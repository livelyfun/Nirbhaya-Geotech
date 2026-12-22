import dns from "node:dns";
import { neon } from "@neondatabase/serverless";

dns.setDefaultResultOrder("ipv4first");

let cachedSql: ReturnType<typeof neon> | null = null;

export function getDbUrl(): string {
  const url = process.env.DATABASE_URL || process.env.DATABASE_URL_UNPOOLED;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not configured. Check .env for Neon Postgres connection string."
    );
  }
  return url;
}

export function getSql() {
  if (!cachedSql) {
    cachedSql = neon(getDbUrl());
  }
  return cachedSql;
}
