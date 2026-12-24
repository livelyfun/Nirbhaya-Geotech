import dns from "node:dns";
import { Pool, type PoolConfig, type QueryResultRow } from "pg";
import { Signer } from "@aws-sdk/rds-signer";

dns.setDefaultResultOrder("ipv4first");

export type SqlRow = Record<string, unknown>;

export interface SqlClient {
  (strings: TemplateStringsArray, ...values: unknown[]): Promise<SqlRow[]>;
  query: (text: string, values?: unknown[]) => Promise<SqlRow[]>;
}

const DEFAULT_REGION = "ap-south-1";
const DEFAULT_PORT = 5432;
const DEFAULT_DATABASE = "nirbhaya_geotech";
const DEFAULT_USER = "nirbhaya_app";

let cachedPool: Pool | null = null;
let cachedSql: SqlClient | null = null;

export function isAwsRdsConfigured(): boolean {
  return Boolean(process.env.NIRBHAYA_AWS_RDS_HOST);
}

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.NIRBHAYA_AWS_RDS_HOST ||
      process.env.DATABASE_URL ||
      process.env.DATABASE_URL_UNPOOLED
  );
}

export function getDbUrl(): string {
  const url = process.env.DATABASE_URL || process.env.DATABASE_URL_UNPOOLED;
  if (!url) {
    throw new Error(
      "Database is not configured. Set NIRBHAYA_AWS_RDS_HOST (or DATABASE_URL fallback)."
    );
  }
  return url;
}

function getPoolConfig(): PoolConfig {
  const rdsHost = process.env.NIRBHAYA_AWS_RDS_HOST;

  if (rdsHost) {
    const port = Number.parseInt(
      process.env.NIRBHAYA_AWS_RDS_PORT || String(DEFAULT_PORT),
      10
    );
    const database = process.env.NIRBHAYA_AWS_RDS_DATABASE || DEFAULT_DATABASE;
    const user = process.env.NIRBHAYA_AWS_RDS_USER || DEFAULT_USER;
    const region = process.env.NIRBHAYA_AWS_REGION || DEFAULT_REGION;
    const useIamAuth =
      (process.env.NIRBHAYA_AWS_RDS_IAM_AUTH || "true").toLowerCase() !== "false";

    const accessKeyId = process.env.NIRBHAYA_AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.NIRBHAYA_AWS_SECRET_ACCESS_KEY;

    const config: PoolConfig = {
      host: rdsHost,
      port: Number.isFinite(port) ? port : DEFAULT_PORT,
      database,
      user,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 30_000,
      ssl: { rejectUnauthorized: false },
    };

    if (useIamAuth) {
      const signer = new Signer({
        region,
        hostname: rdsHost,
        port: config.port!,
        username: user,
        ...(accessKeyId && secretAccessKey
          ? { credentials: { accessKeyId, secretAccessKey } }
          : {}),
      });
      config.password = () => signer.getAuthToken();
    } else if (process.env.NIRBHAYA_AWS_RDS_PASSWORD) {
      config.password = process.env.NIRBHAYA_AWS_RDS_PASSWORD;
    }

    return config;
  }

  return {
    connectionString: getDbUrl(),
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 30_000,
    ssl: { rejectUnauthorized: false },
  };
}

function getPool(): Pool {
  if (!cachedPool) {
    cachedPool = new Pool(getPoolConfig());
    cachedPool.on("error", (err) => {
      console.warn("Postgres pool idle client error:", err.message);
    });
  }
  return cachedPool;
}

function isTransientConnectionError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const code = (err as { code?: string }).code ?? "";
  const msg = err.message.toLowerCase();
  return (
    code === "ECONNRESET" ||
    code === "ECONNREFUSED" ||
    code === "ETIMEDOUT" ||
    code === "57P01" ||
    code === "57P03" ||
    code === "08006" ||
    code === "08001" ||
    code === "08003" ||
    msg.includes("connection terminated") ||
    msg.includes("timeout expired") ||
    msg.includes("resuming") ||
    msg.includes("starting up")
  );
}

async function runQuery(text: string, values: unknown[] = []): Promise<SqlRow[]> {
  const pool = getPool();
  try {
    const res = await pool.query<QueryResultRow>(text, values);
    return res.rows as SqlRow[];
  } catch (err) {
    if (!isTransientConnectionError(err)) {
      throw err;
    }
    // Single retry for Aurora Serverless v2 auto-pause wake-up / transient drop
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const retryRes = await pool.query<QueryResultRow>(text, values);
    return retryRes.rows as SqlRow[];
  }
}

export function getSql(): SqlClient {
  if (!cachedSql) {
    const tagged = (strings: TemplateStringsArray, ...values: unknown[]) => {
      let text = strings[0] ?? "";
      for (let i = 0; i < values.length; i++) {
        text += `$${i + 1}${strings[i + 1] ?? ""}`;
      }
      return runQuery(text, values);
    };
    const client = tagged as SqlClient;
    client.query = (text: string, values?: unknown[]) => runQuery(text, values ?? []);
    cachedSql = client;
  }
  return cachedSql;
}
