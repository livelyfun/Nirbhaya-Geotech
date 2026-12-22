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

const ArticleUpdateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  title: z.string().trim().min(2).max(220).optional(),
  excerpt: z.string().trim().min(1).max(1500).optional(),
  category: z
    .enum([
      "Ground & Foundations",
      "Design & Build",
      "Case Notes",
      "Local Guides",
      "Lab & Materials",
    ])
    .optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
  publishedAt: z.string().trim().min(4).max(40).optional(),
  readingTime: z.string().trim().min(1).max(40).optional(),
  authorName: z.string().trim().min(1).max(140).optional(),
  authorRole: z.string().trim().min(1).max(140).optional(),
  cover: MediaAssetSchema.optional(),
  featured: z.boolean().optional(),
  body: z.array(ArticleBlockSchema).optional(),
  relatedProjectSlug: z.string().trim().nullable().optional(),
  relatedServiceSlugs: z.array(z.string().trim().min(1)).optional(),
  seo: z
    .object({
      title: z.string().trim().min(1).max(220),
      description: z.string().trim().min(1).max(500),
    })
    .optional(),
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
    const parsed = ArticleUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article update." },
        { status: 400 }
      );
    }

    const sql = getSql();
    const existingRows = (await sql`
      SELECT * FROM articles WHERE id = ${id} LIMIT 1
    `) as Array<Record<string, unknown>>;

    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    const ex = existingRows[0];
    const d = parsed.data;

    const [updated] = (await sql`
      UPDATE articles SET
        slug = ${d.slug ?? ex.slug},
        title = ${d.title ?? ex.title},
        excerpt = ${d.excerpt ?? ex.excerpt},
        category = ${d.category ?? ex.category},
        tags = ${JSON.stringify(d.tags ?? ex.tags)}::jsonb,
        published_at = ${d.publishedAt ?? ex.published_at},
        reading_time = ${d.readingTime ?? ex.reading_time},
        author_name = ${d.authorName ?? ex.author_name},
        author_role = ${d.authorRole ?? ex.author_role},
        cover = ${JSON.stringify(d.cover ?? ex.cover)}::jsonb,
        featured = ${d.featured ?? ex.featured},
        body = ${JSON.stringify(d.body ?? ex.body)}::jsonb,
        related_project_slug = ${
          d.relatedProjectSlug !== undefined
            ? d.relatedProjectSlug
            : ex.related_project_slug
        },
        related_service_slugs = ${JSON.stringify(
          d.relatedServiceSlugs ?? ex.related_service_slugs
        )}::jsonb,
        seo = ${JSON.stringify(d.seo ?? ex.seo)}::jsonb,
        is_active = ${d.isActive ?? ex.is_active},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `) as Array<Record<string, unknown>>;

    revalidateCmsTags(CMS_TAGS.articles);
    return NextResponse.json({ ok: true, article: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique")) {
      return NextResponse.json(
        { error: "An article with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("PATCH /api/cms/articles/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update article." },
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
  await sql`DELETE FROM articles WHERE id = ${id}`;
  revalidateCmsTags(CMS_TAGS.articles);
  return NextResponse.json({ ok: true });
}
