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

const ProjectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(200),
  client: z.string().trim().min(1).max(200),
  location: z.string().trim().min(1).max(200),
  sector: z.enum([
    "Residential",
    "Commercial",
    "Hospitality",
    "Institutional",
    "Infrastructure",
  ]),
  year: z.string().trim().min(4).max(16),
  featured: z.boolean().default(false),
  scope: z.string().trim().min(1).max(300),
  services: z.array(z.string().trim().min(1)).default([]),
  summary: z.string().trim().min(1).max(1500),
  challenge: z.string().trim().min(1).max(4000),
  methodology: z.string().trim().min(1).max(4000),
  outcome: z.string().trim().min(1).max(4000),
  standards: z.array(z.string().trim().min(1)).default([]),
  keyFindings: z
    .array(
      z.object({
        parameter: z.string().trim().min(1),
        value: z.string().trim().min(1),
      })
    )
    .default([]),
  image: MediaAssetSchema,
  sortOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const sector = searchParams.get("sector")?.trim() || "";
  const featured = searchParams.get("featured")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "6", 10) || 6)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT * FROM projects
    ORDER BY sort_order ASC, created_at DESC, id ASC
  `) as Array<Record<string, unknown>>;

  const filtered = rows.filter((r) => {
    if (sector && sector !== "All" && r.sector !== sector) return false;
    if (featured === "true" && !r.featured) return false;
    if (featured === "false" && r.featured) return false;
    if (q) {
      const hay = `${r.title} ${r.slug} ${r.location} ${r.client} ${r.scope} ${r.summary}`.toLowerCase();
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
      slug: r.slug,
      title: r.title,
      client: r.client,
      location: r.location,
      sector: r.sector,
      year: r.year,
      featured: r.featured,
      scope: r.scope,
      services: r.services,
      summary: r.summary,
      challenge: r.challenge,
      methodology: r.methodology,
      outcome: r.outcome,
      standards: r.standards,
      keyFindings: r.key_findings,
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
    const parsed = ProjectInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = `prj-${crypto.randomBytes(4).toString("hex")}`;
    const sql = getSql();

    const [created] = (await sql`
      INSERT INTO projects (
        id, slug, title, client, location, sector, year, featured, scope,
        services, summary, challenge, methodology, outcome, standards,
        key_findings, image, sort_order, is_active
      ) VALUES (
        ${id}, ${d.slug}, ${d.title}, ${d.client}, ${d.location}, ${d.sector},
        ${d.year}, ${d.featured}, ${d.scope}, ${JSON.stringify(d.services)}::jsonb,
        ${d.summary}, ${d.challenge}, ${d.methodology}, ${d.outcome},
        ${JSON.stringify(d.standards)}::jsonb, ${JSON.stringify(d.keyFindings)}::jsonb,
        ${JSON.stringify(d.image)}::jsonb, ${d.sortOrder ?? 100}, ${d.isActive ?? true}
      )
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.projects);
    return NextResponse.json({ ok: true, project: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "A project with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("POST /api/cms/projects error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
