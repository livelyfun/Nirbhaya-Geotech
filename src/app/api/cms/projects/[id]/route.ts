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

const ProjectUpdateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  title: z.string().trim().min(2).max(200).optional(),
  client: z.string().trim().min(1).max(200).optional(),
  location: z.string().trim().min(1).max(200).optional(),
  sector: z
    .enum([
      "Residential",
      "Commercial",
      "Hospitality",
      "Institutional",
      "Infrastructure",
    ])
    .optional(),
  year: z.string().trim().min(4).max(16).optional(),
  featured: z.boolean().optional(),
  scope: z.string().trim().min(1).max(300).optional(),
  services: z.array(z.string().trim().min(1)).optional(),
  summary: z.string().trim().min(1).max(1500).optional(),
  challenge: z.string().trim().min(1).max(4000).optional(),
  methodology: z.string().trim().min(1).max(4000).optional(),
  outcome: z.string().trim().min(1).max(4000).optional(),
  standards: z.array(z.string().trim().min(1)).optional(),
  keyFindings: z
    .array(
      z.object({
        parameter: z.string().trim().min(1),
        value: z.string().trim().min(1),
      })
    )
    .optional(),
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
    const parsed = ProjectUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    const sql = getSql();
    const existingRows = (await sql`
      SELECT * FROM projects WHERE id = ${id} LIMIT 1
    `) as Array<Record<string, unknown>>;

    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const ex = existingRows[0];
    const d = parsed.data;

    const [updated] = (await sql`
      UPDATE projects SET
        slug = ${d.slug ?? ex.slug},
        title = ${d.title ?? ex.title},
        client = ${d.client ?? ex.client},
        location = ${d.location ?? ex.location},
        sector = ${d.sector ?? ex.sector},
        year = ${d.year ?? ex.year},
        featured = ${d.featured ?? ex.featured},
        scope = ${d.scope ?? ex.scope},
        services = ${JSON.stringify(d.services ?? ex.services)}::jsonb,
        summary = ${d.summary ?? ex.summary},
        challenge = ${d.challenge ?? ex.challenge},
        methodology = ${d.methodology ?? ex.methodology},
        outcome = ${d.outcome ?? ex.outcome},
        standards = ${JSON.stringify(d.standards ?? ex.standards)}::jsonb,
        key_findings = ${JSON.stringify(d.keyFindings ?? ex.key_findings)}::jsonb,
        image = ${JSON.stringify(d.image ?? ex.image)}::jsonb,
        sort_order = ${d.sortOrder ?? ex.sort_order},
        is_active = ${d.isActive ?? ex.is_active},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.projects);
    return NextResponse.json({ ok: true, project: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "A project with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("PATCH /api/cms/projects/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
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
  await sql`DELETE FROM projects WHERE id = ${id}`;
  revalidateCmsTags(CMS_TAGS.projects);
  return NextResponse.json({ ok: true });
}
