import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireCmsSession } from "@/lib/auth";
import { CMS_TAGS, revalidateCmsTags } from "@/lib/cms/cache";
import { SITE_SETTINGS } from "@/lib/cms/mock-data";
import { getSql } from "@/lib/db";
import { parseJsonBody } from "@/lib/http";
import type { SiteSettings } from "@/types/cms";

const SiteSettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(200),
  shortName: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(2000),
  registrationNote: z.string().trim().min(2).max(300),
  address: z.object({
    line1: z.string().trim().min(1).max(160),
    city: z.string().trim().min(1).max(100),
    country: z.string().trim().min(1).max(100),
  }),
  contact: z.object({
    phonePrimary: z.string().trim().max(60).optional(),
    phoneSecondary: z.string().trim().max(60).optional(),
    email: z.string().trim().email().max(160),
    officeHours: z.string().trim().min(2).max(160),
  }),
  heroStats: z
    .array(
      z.object({
        value: z.string().trim().min(1).max(40),
        label: z.string().trim().min(1).max(100),
        unit: z.string().trim().max(40).optional(),
      })
    )
    .min(1),
  standards: z
    .array(
      z.object({
        code: z.string().trim().min(1).max(80),
        authority: z.string().trim().min(1).max(140),
        scope: z.string().trim().min(1).max(240),
      })
    )
    .min(1),
});

export async function GET() {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const sql = getSql();
  const rows = (await sql`
    SELECT value FROM site_settings WHERE key = 'site_settings' LIMIT 1
  `) as Array<{ value: SiteSettings }>;

  return NextResponse.json({
    settings: rows[0]?.value ?? SITE_SETTINGS,
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = SiteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings payload." },
        { status: 400 }
      );
    }

    const sql = getSql();
    await sql`
      INSERT INTO site_settings (key, value, updated_at)
      VALUES ('site_settings', ${JSON.stringify(parsed.data)}::jsonb, NOW())
      ON CONFLICT (key) DO UPDATE SET
        value = EXCLUDED.value,
        updated_at = NOW()
    `;

    revalidateCmsTags(CMS_TAGS.site);
    return NextResponse.json({ ok: true, settings: parsed.data });
  } catch (err) {
    console.error("PATCH /api/cms/settings error:", err);
    return NextResponse.json(
      { error: "Failed to save site settings." },
      { status: 500 }
    );
  }
}
