import { getSql } from "@/lib/db";

export interface CmsAdminConfig {
  adminPath: string;
  username: string;
  passwordHash: string | null;
  sessionVersion: number;
}

export const RESERVED_ADMIN_PREFIXES = [
  "/",
  "/api",
  "/services",
  "/projects",
  "/journal",
  "/about",
  "/contact",
  "/brand",
  "/images",
  "/videos",
  "/_next",
  "/cms-internal",
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
] as const;

export function normalizeAdminPath(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed === "/") return "/";
  return trimmed.replace(/\/+$/, "");
}

export function validateAdminPath(raw: string): {
  valid: boolean;
  normalized?: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/")) {
    return { valid: false, error: "Admin path must start with '/'." };
  }
  if (trimmed.length > 1 && trimmed.endsWith("/")) {
    return {
      valid: false,
      error: "Admin path must not end with a trailing slash.",
    };
  }
  if (trimmed.includes("//")) {
    return { valid: false, error: "Admin path cannot contain '//'." };
  }
  if (trimmed.length < 2 || trimmed.length > 64) {
    return {
      valid: false,
      error: "Admin path must be between 2 and 64 characters.",
    };
  }
  if (!/^\/[a-z0-9-/]+$/.test(trimmed)) {
    return {
      valid: false,
      error:
        "Admin path may only contain lowercase letters, numbers, hyphens, and '/' segments.",
    };
  }
  if (trimmed.startsWith("/-") || trimmed.endsWith("-")) {
    return {
      valid: false,
      error: "Admin path segments cannot start or end with '-'.",
    };
  }

  for (const prefix of RESERVED_ADMIN_PREFIXES) {
    if (prefix === "/") {
      if (trimmed === "/") {
        return { valid: false, error: "Admin path cannot be '/'." };
      }
      continue;
    }
    if (
      trimmed === prefix ||
      trimmed.startsWith(`${prefix}/`) ||
      prefix.startsWith(`${trimmed}/`)
    ) {
      return {
        valid: false,
        error: `Admin path collides with reserved route '${prefix}'.`,
      };
    }
  }

  return { valid: true, normalized: trimmed };
}

export function getEnvFallbackAdminPath(): string {
  const raw = process.env.ADMIN_PATH || "/admin";
  const checked = validateAdminPath(raw);
  return checked.valid && checked.normalized ? checked.normalized : "/admin";
}

/**
 * Queries `cms_admin_config` directly from Neon Postgres (no stale module-level cache).
 * Falls back to `.env` values only when the table/row is not yet initialized.
 */
export async function getCmsAdminConfig(): Promise<CmsAdminConfig> {
  const fallbackPath = getEnvFallbackAdminPath();
  const fallbackUsername = process.env.ADMIN_USERNAME || "nirbhaya-admin";

  if (!process.env.DATABASE_URL && !process.env.DATABASE_URL_UNPOOLED) {
    return {
      adminPath: fallbackPath,
      username: fallbackUsername,
      passwordHash: null,
      sessionVersion: 1,
    };
  }

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT admin_path, username, password_hash, session_version
      FROM cms_admin_config
      WHERE id = 1
      LIMIT 1
    `) as Array<{
      admin_path: string;
      username: string;
      password_hash: string;
      session_version: number;
    }>;

    if (rows.length > 0) {
      const row = rows[0];
      return {
        adminPath: normalizeAdminPath(row.admin_path),
        username: row.username,
        passwordHash: row.password_hash,
        sessionVersion: Number(row.session_version) || 1,
      };
    }
  } catch {
    // Table may not exist yet prior to migration
  }

  return {
    adminPath: fallbackPath,
    username: fallbackUsername,
    passwordHash: null,
    sessionVersion: 1,
  };
}
