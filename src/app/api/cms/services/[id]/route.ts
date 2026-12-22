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
  width: z.number().int().positive().default(1920),
  height: z.number().int().positive().default(1080),
});

const ServiceUpdateSchema = z.object({
  index: z.string().trim().min(1).max(16).optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  title: z.string().trim().min(2).max(200).optional(),
  shortTitle: z.string().trim().min(2).max(120).optional(),
  summary: z.string().trim().min(1).max(1500).optional(),
  description: z.string().trim().min(1).max(4000).optional(),
  iconName: z
    .enum([
      "soil",
      "structure",
      "planning",
      "construction",
      "architecture",
      "interior",
      "estimate",
      "valuation",
      "survey",
    ])
    .optional(),
  featured: z.boolean().optional(),
  standards: z.array(z.string().trim().min(1)).optional(),
  fieldMethods: z.array(z.string().trim().min(1)).optional(),
  deliverables: z.array(z.string().trim().min(1)).optional(),
  equipmentUsed: z.array(z.string().trim().min(1)).optional(),
  idealFor: z.array(z.string().trim().min(1)).optional(),
  image: MediaAssetSchema.optional(),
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
    const parsed = ServiceUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service update." },
        { status: 400 }
      );
    }

    const sql = getSql();
    const existingRows = (await sql`
      SELECT * FROM services WHERE id = ${id} LIMIT 1
    `) as Array<Record<string, unknown>>;

    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    const ex = existingRows[0];
    const d = parsed.data;

    const [updated] = (await sql`
      UPDATE services SET
        index_code = ${d.index ?? ex.index_code},
        slug = ${d.slug ?? ex.slug},
        title = ${d.title ?? ex.title},
        short_title = ${d.shortTitle ?? ex.short_title},
        summary = ${d.summary ?? ex.summary},
        description = ${d.description ?? ex.description},
        icon_name = ${d.iconName ?? ex.icon_name},
        featured = ${d.featured ?? ex.featured},
        standards = ${JSON.stringify(d.standards ?? ex.standards)}::jsonb,
        field_methods = ${JSON.stringify(d.fieldMethods ?? ex.field_methods)}::jsonb,
        deliverables = ${JSON.stringify(d.deliverables ?? ex.deliverables)}::jsonb,
        equipment_used = ${JSON.stringify(d.equipmentUsed ?? ex.equipment_used)}::jsonb,
        ideal_for = ${JSON.stringify(d.idealFor ?? ex.ideal_for)}::jsonb,
        image = ${JSON.stringify(d.image ?? ex.image)}::jsonb,
        sort_order = ${d.sortOrder ?? ex.sort_order},
        is_active = ${d.isActive ?? ex.is_active},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.services);
    return NextResponse.json({ ok: true, service: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "A service with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("PATCH /api/cms/services/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update service." },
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
  await sql`DELETE FROM services WHERE id = ${id}`;
  revalidateCmsTags(CMS_TAGS.services);
  return NextResponse.json({ ok: true });
}
