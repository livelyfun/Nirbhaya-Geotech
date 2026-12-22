import { cacheLife, cacheTag } from "next/cache";
import { getSql } from "@/lib/db";
import { ARTICLES } from "./articles";
import {
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  SITE_SETTINGS,
  TEAM_MEMBERS,
} from "./mock-data";
import type {
  Article,
  ArticleBlock,
  ArticleCategory,
  ArticleSummary,
  MediaAsset,
  ProcessStep,
  Project,
  ProjectSector,
  ProjectSummary,
  Service,
  ServiceListItem,
  ServiceOption,
  SiteSettings,
  TeamMember,
} from "@/types/cms";

function parseJson<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function mapServiceSummaryRow(row: Record<string, unknown>): ServiceListItem {
  return {
    id: String(row.id),
    index: String(row.index_code),
    slug: String(row.slug),
    title: String(row.title),
    shortTitle: String(row.short_title),
    summary: String(row.summary),
    description: String(row.description),
    iconName: String(row.icon_name) as Service["iconName"],
    featured: Boolean(row.featured),
    standards: parseJson<string[]>(row.standards, []),
    deliverables: parseJson<string[]>(row.deliverables, []),
    image: parseJson<MediaAsset>(row.image, {
      url: "/images/service-lab.png",
      alt: String(row.title),
      width: 1200,
      height: 896,
    }),
  };
}

function mapServiceRow(row: Record<string, unknown>): Service {
  return {
    ...mapServiceSummaryRow(row),
    fieldMethods: parseJson<string[]>(row.field_methods, []),
    equipmentUsed: parseJson<string[]>(row.equipment_used, []),
    idealFor: parseJson<string[]>(row.ideal_for, []),
  };
}

function mapProjectSummaryRow(row: Record<string, unknown>): ProjectSummary {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    client: String(row.client),
    location: String(row.location),
    sector: String(row.sector) as ProjectSector,
    year: String(row.year),
    featured: Boolean(row.featured),
    scope: String(row.scope),
    services: parseJson<string[]>(row.services, []),
    summary: String(row.summary),
    image: parseJson<MediaAsset>(row.image, {
      url: "/images/projects/resort-courtyard.jpg",
      alt: String(row.title),
      width: 1920,
      height: 1080,
    }),
  };
}

function mapProjectRow(row: Record<string, unknown>): Project {
  return {
    ...mapProjectSummaryRow(row),
    challenge: String(row.challenge),
    methodology: String(row.methodology),
    outcome: String(row.outcome),
    standards: parseJson<string[]>(row.standards, []),
    keyFindings: parseJson<Array<{ parameter: string; value: string }>>(
      row.key_findings,
      []
    ),
  };
}

function mapArticleSummaryRow(row: Record<string, unknown>): ArticleSummary {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    category: String(row.category) as ArticleCategory,
    tags: parseJson<string[]>(row.tags, []),
    publishedAt: String(row.published_at),
    readingTime: String(row.reading_time),
    authorName: String(row.author_name),
    cover: parseJson<MediaAsset>(row.cover, {
      url: "/images/projects/urban-infill-residence.jpg",
      alt: String(row.title),
      width: 1920,
      height: 1080,
    }),
    featured: Boolean(row.featured),
  };
}

function mapArticleRow(row: Record<string, unknown>): Article {
  return {
    ...mapArticleSummaryRow(row),
    authorRole: String(row.author_role),
    body: parseJson<ArticleBlock[]>(row.body, []),
    relatedProjectSlug: row.related_project_slug
      ? String(row.related_project_slug)
      : undefined,
    relatedServiceSlugs: parseJson<string[]>(row.related_service_slugs, []),
    seo: parseJson<{ title: string; description: string }>(row.seo, {
      title: String(row.title),
      description: String(row.excerpt),
    }),
  };
}

function toServiceListItem(s: Service): ServiceListItem {
  return {
    id: s.id,
    index: s.index,
    slug: s.slug,
    title: s.title,
    shortTitle: s.shortTitle,
    summary: s.summary,
    description: s.description,
    iconName: s.iconName,
    featured: s.featured,
    standards: s.standards,
    deliverables: s.deliverables,
    image: s.image,
  };
}

function toProjectSummary(p: Project): ProjectSummary {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    client: p.client,
    location: p.location,
    sector: p.sector,
    year: p.year,
    featured: p.featured,
    scope: p.scope,
    services: p.services,
    summary: p.summary,
    image: p.image,
  };
}

function toArticleSummary(a: Article): ArticleSummary {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    tags: a.tags,
    publishedAt: a.publishedAt,
    readingTime: a.readingTime,
    authorName: a.authorName,
    cover: a.cover,
    featured: a.featured,
  };
}

function mapTeamRow(row: Record<string, unknown>): TeamMember {
  const rawImg = row.image
    ? parseJson<MediaAsset | null>(row.image, null)
    : null;
  return {
    id: String(row.id),
    name: String(row.name),
    role: String(row.role),
    motto: String(row.motto),
    credentials: String(row.credentials),
    experienceYears: Number(row.experience_years) || 1,
    specialization: String(row.specialization),
    bio: String(row.bio),
    image: rawImg ?? undefined,
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("days");
  cacheTag("site");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT value FROM site_settings WHERE key = 'site_settings' LIMIT 1
    `) as Array<{ value: unknown }>;
    if (rows.length > 0) {
      return parseJson<SiteSettings>(rows[0].value, SITE_SETTINGS);
    }
  } catch (err) {
    console.warn("getSiteSettings fallback:", err);
  }
  return SITE_SETTINGS;
}

export async function getServiceSummaries(): Promise<ServiceListItem[]> {
  "use cache";
  cacheLife("days");
  cacheTag("services");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT id, index_code, slug, title, short_title, summary, description,
             icon_name, featured, standards, deliverables, image
      FROM services
      WHERE is_active = TRUE
      ORDER BY sort_order ASC, index_code ASC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapServiceSummaryRow);
    }
  } catch (err) {
    console.warn("getServiceSummaries fallback:", err);
  }
  return SERVICES.map(toServiceListItem);
}

export async function getServiceOptions(): Promise<ServiceOption[]> {
  "use cache";
  cacheLife("days");
  cacheTag("services");

  const summaries = await getServiceSummaries();
  return summaries.map(({ id, index, slug, title }) => ({
    id,
    index,
    slug,
    title,
  }));
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("days");
  cacheTag("services");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM services
      WHERE is_active = TRUE
      ORDER BY sort_order ASC, index_code ASC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapServiceRow);
    }
  } catch (err) {
    console.warn("getServices fallback:", err);
  }
  return SERVICES;
}

export async function getFeaturedServices(): Promise<Service[]> {
  "use cache";
  cacheLife("days");
  cacheTag("services");

  const all = await getServices();
  return all.filter((service) => service.featured);
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | undefined> {
  "use cache";
  cacheLife("days");
  cacheTag("services");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM services
      WHERE slug = ${slug} AND is_active = TRUE
      LIMIT 1
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return mapServiceRow(rows[0]);
    }
    return undefined;
  } catch (err) {
    console.warn("getServiceBySlug fallback:", err);
    return SERVICES.find((service) => service.slug === slug);
  }
}

export async function getProjectSummaries(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT id, slug, title, client, location, sector, year, featured,
             scope, services, summary, image
      FROM projects
      WHERE is_active = TRUE
      ORDER BY sort_order ASC, year DESC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapProjectSummaryRow);
    }
  } catch (err) {
    console.warn("getProjectSummaries fallback:", err);
  }
  return PROJECTS.map(toProjectSummary);
}

export async function getFeaturedProjectSummaries(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  const all = await getProjectSummaries();
  return all.filter((project) => project.featured);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM projects
      WHERE is_active = TRUE
      ORDER BY sort_order ASC, year DESC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapProjectRow);
    }
  } catch (err) {
    console.warn("getProjects fallback:", err);
  }
  return PROJECTS;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  const all = await getProjects();
  return all.filter((project) => project.featured);
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM projects
      WHERE slug = ${slug} AND is_active = TRUE
      LIMIT 1
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return mapProjectRow(rows[0]);
    }
    return undefined;
  } catch (err) {
    console.warn("getProjectBySlug fallback:", err);
    return PROJECTS.find((project) => project.slug === slug);
  }
}

export async function getArticleSummaries(): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT id, slug, title, excerpt, category, tags, published_at,
             reading_time, author_name, cover, featured
      FROM articles
      WHERE is_active = TRUE
      ORDER BY published_at DESC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapArticleSummaryRow);
    }
  } catch (err) {
    console.warn("getArticleSummaries fallback:", err);
  }
  return [...ARTICLES]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .map(toArticleSummary);
}

export async function getFeaturedArticleSummary(): Promise<
  ArticleSummary | undefined
> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  const all = await getArticleSummaries();
  return all.find((article) => article.featured) ?? all[0];
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM articles
      WHERE is_active = TRUE
      ORDER BY published_at DESC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapArticleRow);
    }
  } catch (err) {
    console.warn("getArticles fallback:", err);
  }
  return [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getFeaturedArticle(): Promise<Article | undefined> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  const all = await getArticles();
  return all.find((article) => article.featured) ?? all[0];
}

export async function getArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM articles
      WHERE slug = ${slug} AND is_active = TRUE
      LIMIT 1
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return mapArticleRow(rows[0]);
    }
    return undefined;
  } catch (err) {
    console.warn("getArticleBySlug fallback:", err);
    return ARTICLES.find((article) => article.slug === slug);
  }
}

export async function getArticleCategories(): Promise<ArticleCategory[]> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  const all = await getArticleSummaries();
  return Array.from(new Set(all.map((article) => article.category)));
}

export async function getRelatedArticles(
  slug: string,
  limit = 2
): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag("articles");

  const all = await getArticleSummaries();
  const current = all.find((article) => article.slug === slug);
  if (!current) return all.slice(0, limit);

  const sameCategory = all.filter(
    (article) =>
      article.slug !== slug && article.category === current.category
  );
  const others = all.filter(
    (article) =>
      article.slug !== slug && article.category !== current.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("days");
  cacheTag("team");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT * FROM team_members
      WHERE is_active = TRUE
      ORDER BY sort_order ASC, id ASC
    `) as Array<Record<string, unknown>>;
    if (rows.length > 0) {
      return rows.map(mapTeamRow);
    }
  } catch (err) {
    console.warn("getTeamMembers fallback:", err);
  }
  return TEAM_MEMBERS;
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  "use cache";
  cacheLife("days");
  cacheTag("process");

  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT step, code, title, summary, deliverable
      FROM process_steps
      ORDER BY sort_order ASC, step ASC
    `) as Array<{
      step: string;
      code: string;
      title: string;
      summary: string;
      deliverable: string;
    }>;
    if (rows.length > 0) {
      return rows;
    }
  } catch (err) {
    console.warn("getProcessSteps fallback:", err);
  }
  return PROCESS_STEPS;
}
