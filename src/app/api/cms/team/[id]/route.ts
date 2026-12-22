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

const TeamUpdateSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  role: z.string().trim().min(2).max(160).optional(),
  motto: z.string().trim().min(2).max(400).optional(),
  credentials: z.string().trim().min(2).max(300).optional(),
  experienceYears: z.number().int().min(1).max(70).optional(),
  specialization: z.string().trim().min(2).max(400).optional(),
  bio: z.string().trim().min(2).max(2000).optional(),
  image: MediaAssetSchema.nullable().optional(),
  sortOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = TeamUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid team member update." },
        { status: 400 }
      );
    }

    const sql = getSql();
    const existingRows = (await sql`
      SELECT * FROM team_members WHERE id = ${id} LIMIT 1
    `) as Array<Record<string, unknown>>;

    if (existingRows.length === 0) {
      return NextResponse.json(
        { error: "Team member not found." },
        { status: 404 }
      );
    }

    const ex = existingRows[0];
    const d = parsed.data;
    const nextImage = d.image !== undefined ? d.image : ex.image;

    const [updated] = (await sql`
      UPDATE team_members SET
        name = ${d.name ?? ex.name},
        role = ${d.role ?? ex.role},
        motto = ${d.motto ?? ex.motto},
        credentials = ${d.credentials ?? ex.credentials},
        experience_years = ${d.experienceYears ?? ex.experience_years},
        specialization = ${d.specialization ?? ex.specialization},
        bio = ${d.bio ?? ex.bio},
        image = ${nextImage ? JSON.stringify(nextImage) : null}::jsonb,
        sort_order = ${d.sortOrder ?? ex.sort_order},
        is_active = ${d.isActive ?? ex.is_active},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.team);
    return NextResponse.json({ ok: true, member: updated });
  } catch (err) {
    console.error("PATCH /api/cms/team/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update team member." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  const sql = getSql();
  await sql`DELETE FROM team_members WHERE id = ${id}`;
  revalidateCmsTags(CMS_TAGS.team);
  return NextResponse.json({ ok: true });
}
