import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireCmsSession } from "@/lib/auth";
import { CMS_TAGS, revalidateCmsTags } from "@/lib/cms/cache";
import { getSql } from "@/lib/db";
import { parseJsonBody } from "@/lib/http";

const MediaAssetSchema = z.object({
  url: z.string().trim().min(1),
  publicId: z.string().trim().optional(),
  alt: z.string().trim().min(1),
  width: z.number().int().positive().default(800),
  height: z.number().int().positive().default(1000),
});

const TeamInputSchema = z.object({
  name: z.string().trim().min(2).max(160),
  role: z.string().trim().min(2).max(160),
  motto: z.string().trim().min(2).max(400),
  credentials: z.string().trim().min(2).max(300),
  experienceYears: z.number().int().min(1).max(70),
  specialization: z.string().trim().min(2).max(400),
  bio: z.string().trim().min(2).max(2000),
  image: MediaAssetSchema.nullable().optional(),
  sortOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "6", 10) || 6)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT * FROM team_members
    ORDER BY sort_order ASC, id ASC
  `) as Array<Record<string, unknown>>;

  const filtered = rows.filter((r) => {
    if (q) {
      const hay = `${r.name} ${r.role} ${r.specialization} ${r.credentials} ${r.bio}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const items = filtered
    .slice((safePage - 1) * limit, safePage * limit)
    .map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role,
      motto: r.motto,
      credentials: r.credentials,
      experienceYears: r.experience_years,
      specialization: r.specialization,
      bio: r.bio,
      image: r.image ?? undefined,
      sortOrder: r.sort_order,
      isActive: r.is_active,
    }));

  return NextResponse.json({
    items,
    total,
    page: safePage,
    limit,
    totalPages,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = TeamInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid team member data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = `tm-${crypto.randomBytes(4).toString("hex")}`;
    const sql = getSql();

    const [created] = (await sql`
      INSERT INTO team_members (
        id, name, role, motto, credentials, experience_years,
        specialization, bio, image, sort_order, is_active
      ) VALUES (
        ${id}, ${d.name}, ${d.role}, ${d.motto}, ${d.credentials},
        ${d.experienceYears}, ${d.specialization}, ${d.bio},
        ${d.image ? JSON.stringify(d.image) : null}::jsonb,
        ${d.sortOrder ?? 100}, ${d.isActive ?? true}
      )
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.team);
    return NextResponse.json({ ok: true, member: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/cms/team error:", err);
    return NextResponse.json(
      { error: "Failed to create team member." },
      { status: 500 }
    );
  }
}
