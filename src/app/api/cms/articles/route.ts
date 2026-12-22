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

const ArticleBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string().trim().min(1) }),
  z.object({ type: z.literal("heading"), text: z.string().trim().min(1) }),
  z.object({
    type: z.literal("list"),
    items: z.array(z.string().trim().min(1)).min(1),
  }),
  z.object({
    type: z.literal("quote"),
    text: z.string().trim().min(1),
    attribution: z.string().trim().optional(),
  }),
  z.object({
    type: z.literal("figure"),
    asset: MediaAssetSchema,
    caption: z.string().trim().optional(),
  }),
]);

const ArticleInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(220),
  excerpt: z.string().trim().min(1).max(1500),
  category: z.enum([
    "Ground & Foundations",
    "Design & Build",
    "Case Notes",
    "Local Guides",
    "Lab & Materials",
  ]),
  tags: z.array(z.string().trim().min(1)).default([]),
  publishedAt: z.string().trim().min(4).max(40),
  readingTime: z.string().trim().min(1).max(40),
  authorName: z.string().trim().min(1).max(140),
  authorRole: z.string().trim().min(1).max(140),
  cover: MediaAssetSchema,
  featured: z.boolean().default(false),
  body: z.array(ArticleBlockSchema).default([]),
  relatedProjectSlug: z.string().trim().optional(),
  relatedServiceSlugs: z.array(z.string().trim().min(1)).default([]),
  seo: z.object({
    title: z.string().trim().min(1).max(220),
    description: z.string().trim().min(1).max(500),
  }),
  isActive: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category")?.trim() || "";
  const featured = searchParams.get("featured")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "6", 10) || 6)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT * FROM articles
    ORDER BY published_at DESC, created_at DESC, id ASC
  `) as Array<Record<string, unknown>>;

  const filtered = rows.filter((r) => {
    if (category && category !== "All" && r.category !== category) return false;
    if (featured === "true" && !r.featured) return false;
    if (featured === "false" && r.featured) return false;
    if (q) {
      const hay = `${r.title} ${r.slug} ${r.excerpt} ${r.category} ${JSON.stringify(r.tags)}`.toLowerCase();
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
      excerpt: r.excerpt,
      category: r.category,
      tags: r.tags,
      publishedAt: r.published_at,
      readingTime: r.reading_time,
      authorName: r.author_name,
      authorRole: r.author_role,
      cover: r.cover,
      featured: r.featured,
      body: r.body,
      relatedProjectSlug: r.related_project_slug ?? undefined,
      relatedServiceSlugs: r.related_service_slugs,
      seo: r.seo,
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
    const parsed = ArticleInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = `art-${crypto.randomBytes(4).toString("hex")}`;
    const sql = getSql();

    const [created] = (await sql`
      INSERT INTO articles (
        id, slug, title, excerpt, category, tags, published_at, reading_time,
        author_name, author_role, cover, featured, body, related_project_slug,
        related_service_slugs, seo, is_active
      ) VALUES (
        ${id}, ${d.slug}, ${d.title}, ${d.excerpt}, ${d.category},
        ${JSON.stringify(d.tags)}::jsonb, ${d.publishedAt}, ${d.readingTime},
        ${d.authorName}, ${d.authorRole}, ${JSON.stringify(d.cover)}::jsonb,
        ${d.featured}, ${JSON.stringify(d.body)}::jsonb,
        ${d.relatedProjectSlug || null},
        ${JSON.stringify(d.relatedServiceSlugs)}::jsonb,
        ${JSON.stringify(d.seo)}::jsonb, ${d.isActive ?? true}
      )
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.articles);
    return NextResponse.json({ ok: true, article: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "An article with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("POST /api/cms/articles error:", err);
    return NextResponse.json(
      { error: "Failed to create article." },
      { status: 500 }
    );
  }
}
