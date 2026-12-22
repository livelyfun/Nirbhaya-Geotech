import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getCmsAdminConfig } from "@/lib/admin-config";

export const CMS_SESSION_COOKIE = "nirbhaya_cms_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface CmsSessionPayload {
  u: string;
  v: number;
  exp: number;
}

export interface AuthenticatedCmsSession {
  username: string;
  sessionVersion: number;
  adminPath: string;
}

function getSessionSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET;
  if (explicit && explicit.length >= 16) return explicit;
  const seed = process.env.DATABASE_URL || process.env.ADMIN_PASSWORD || "nirbhaya-fallback-secret";
  return crypto.createHash("sha256").update(seed).digest("hex");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hashHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function signSessionToken(username: string, sessionVersion: number): string {
  const payload: CmsSessionPayload = {
    u: username,
    v: sessionVersion,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): CmsSessionPayload | null {
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as CmsSessionPayload;
    if (
      typeof parsed?.u !== "string" ||
      typeof parsed?.v !== "number" ||
      typeof parsed?.exp !== "number"
    ) {
      return null;
    }
    if (parsed.exp <= Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<{ ok: boolean; config?: Awaited<ReturnType<typeof getCmsAdminConfig>> }> {
  const config = await getCmsAdminConfig();

  const userBuf = Buffer.from(username.trim(), "utf8");
  const expectedUserBuf = Buffer.from(config.username, "utf8");
  const userMatches =
    userBuf.length === expectedUserBuf.length &&
    crypto.timingSafeEqual(userBuf, expectedUserBuf);

  if (!userMatches) {
    return { ok: false };
  }

  if (config.passwordHash) {
    const passOk = verifyPassword(password, config.passwordHash);
    return passOk ? { ok: true, config } : { ok: false };
  }

  const envPassword = process.env.ADMIN_PASSWORD;
  if (!envPassword) return { ok: false };
  const passBuf = Buffer.from(password, "utf8");
  const expectedPassBuf = Buffer.from(envPassword, "utf8");
  const passOk =
    passBuf.length === expectedPassBuf.length &&
    crypto.timingSafeEqual(passBuf, expectedPassBuf);
  return passOk ? { ok: true, config } : { ok: false };
}

export async function getAuthenticatedCmsSession(): Promise<AuthenticatedCmsSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(CMS_SESSION_COOKIE)?.value;
  if (!raw) return null;

  const payload = verifySessionToken(raw);
  if (!payload) return null;

  const config = await getCmsAdminConfig();
  if (payload.u !== config.username || payload.v !== config.sessionVersion) {
    return null;
  }

  return {
    username: config.username,
    sessionVersion: config.sessionVersion,
    adminPath: config.adminPath,
  };
}

export async function requireCmsSession(): Promise<
  | { session: AuthenticatedCmsSession; errorResponse?: never }
  | { session?: never; errorResponse: NextResponse }
> {
  const session = await getAuthenticatedCmsSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }
  return { session };
}

export function attachSessionCookie(
  res: NextResponse,
  username: string,
  sessionVersion: number
) {
  const token = signSessionToken(username, sessionVersion);
  res.cookies.set(CMS_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(CMS_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
}
