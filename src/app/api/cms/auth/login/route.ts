import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { attachSessionCookie, verifyAdminCredentials } from "@/lib/auth";
import { parseJsonBody } from "@/lib/http";

const LoginSchema = z.object({
  username: z.string().trim().min(1, "Username is required."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(req: NextRequest) {
  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials." },
        { status: 400 }
      );
    }

    const result = await verifyAdminCredentials(
      parsed.data.username,
      parsed.data.password
    );
    if (!result.ok || !result.config) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      username: result.config.username,
      adminPath: result.config.adminPath,
    });
    attachSessionCookie(res, result.config.username, result.config.sessionVersion);
    return res;
  } catch (err) {
    console.error("POST /api/cms/auth/login error:", err);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
