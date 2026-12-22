import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { validateAdminPath } from "@/lib/admin-config";
import {
  attachSessionCookie,
  hashPassword,
  requireCmsSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { getSql } from "@/lib/db";
import { parseJsonBody } from "@/lib/http";

const SettingsSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  adminPath: z.string().trim().optional(),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters.")
    .max(64)
    .regex(/^[a-zA-Z0-9._-]+$/, "Username contains invalid characters.")
    .optional(),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters.")
    .max(128)
    .optional()
    .or(z.literal("")),
});

export async function PATCH(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = SettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings payload." },
        { status: 400 }
      );
    }

    const { currentPassword, adminPath, username, newPassword } = parsed.data;

    // Verify current password against active user
    const check = await verifyAdminCredentials(
      auth.session.username,
      currentPassword
    );
    if (!check.ok || !check.config) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 403 }
      );
    }

    let nextAdminPath = check.config.adminPath;
    if (adminPath !== undefined && adminPath !== "") {
      const pathCheck = validateAdminPath(adminPath);
      if (!pathCheck.valid || !pathCheck.normalized) {
        return NextResponse.json(
          { error: pathCheck.error || "Invalid admin path." },
          { status: 400 }
        );
      }
      nextAdminPath = pathCheck.normalized;
    }

    const nextUsername = username || check.config.username;
    const nextPasswordHash =
      newPassword && newPassword.length >= 8
        ? hashPassword(newPassword)
        : check.config.passwordHash || hashPassword(currentPassword);

    const shouldBumpSession =
      nextUsername !== check.config.username || Boolean(newPassword);
    const nextSessionVersion = shouldBumpSession
      ? check.config.sessionVersion + 1
      : check.config.sessionVersion;

    const sql = getSql();
    await sql`
      INSERT INTO cms_admin_config (id, admin_path, username, password_hash, session_version, updated_at)
      VALUES (1, ${nextAdminPath}, ${nextUsername}, ${nextPasswordHash}, ${nextSessionVersion}, NOW())
      ON CONFLICT (id) DO UPDATE SET
        admin_path = EXCLUDED.admin_path,
        username = EXCLUDED.username,
        password_hash = EXCLUDED.password_hash,
        session_version = EXCLUDED.session_version,
        updated_at = NOW()
    `;

    const res = NextResponse.json({
      ok: true,
      adminPath: nextAdminPath,
      username: nextUsername,
      sessionVersion: nextSessionVersion,
    });
    attachSessionCookie(res, nextUsername, nextSessionVersion);
    return res;
  } catch (err) {
    console.error("PATCH /api/cms/auth/settings error:", err);
    return NextResponse.json(
      { error: "Failed to update admin access settings." },
      { status: 500 }
    );
  }
}
