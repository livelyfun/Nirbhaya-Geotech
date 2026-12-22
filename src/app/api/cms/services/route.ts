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
  width: z.number().int().positive().default(1920),
  height: z.number().int().positive().default(1080),
});

const ServiceInputSchema = z.object({
  index: z.string().trim().min(1).max(16),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(200),
  shortTitle: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(1).max(1500),
  description: z.string().trim().min(1).max(4000),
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
    .default("soil"),
  featured: z.boolean().default(true),
  standards: z.array(z.string().trim().min(1)).default([]),
  fieldMethods: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  equipmentUsed: z.array(z.string().trim().min(1)).default([]),
  idealFor: z.array(z.string().trim().min(1)).default([]),
  image: MediaAssetSchema,
  sortOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "6", 10) || 6)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT * FROM services
    ORDER BY sort_order ASC, index_code ASC, id ASC
  `) as Array<Record<string, unknown>>;

  const filtered = rows.filter((r) => {
    if (featured === "true" && !r.featured) return false;
    if (featured === "false" && r.featured) return false;
    if (q) {
      const hay = `${r.index_code} ${r.title} ${r.short_title} ${r.slug} ${r.summary} ${r.description}`.toLowerCase();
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
      index: r.index_code,
      slug: r.slug,
      title: r.title,
      shortTitle: r.short_title,
      summary: r.summary,
      description: r.description,
      iconName: r.icon_name,
      featured: r.featured,
      standards: r.standards,
      fieldMethods: r.field_methods,
      deliverables: r.deliverables,
      equipmentUsed: r.equipment_used,
      idealFor: r.ideal_for,
      image: r.image,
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
    const parsed = ServiceInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = `srv-${crypto.randomBytes(4).toString("hex")}`;
    const sql = getSql();

    const [created] = (await sql`
      INSERT INTO services (
        id, index_code, slug, title, short_title, summary, description,
        icon_name, featured, standards, field_methods, deliverables,
        equipment_used, ideal_for, image, sort_order, is_active
      ) VALUES (
        ${id}, ${d.index}, ${d.slug}, ${d.title}, ${d.shortTitle}, ${d.summary},
        ${d.description}, ${d.iconName}, ${d.featured},
        ${JSON.stringify(d.standards)}::jsonb, ${JSON.stringify(d.fieldMethods)}::jsonb,
        ${JSON.stringify(d.deliverables)}::jsonb, ${JSON.stringify(d.equipmentUsed)}::jsonb,
        ${JSON.stringify(d.idealFor)}::jsonb, ${JSON.stringify(d.image)}::jsonb,
        ${d.sortOrder ?? 100}, ${d.isActive ?? true}
      )
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.services);
    return NextResponse.json({ ok: true, service: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "A service with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("POST /api/cms/services error:", err);
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 }
    );
  }
}
