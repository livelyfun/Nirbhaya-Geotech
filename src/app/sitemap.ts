import type { MetadataRoute } from "next";
import {
  getArticleSummaries,
  getProjectSummaries,
  getServiceSummaries,
} from "@/lib/cms/repository";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, articles] = await Promise.all([
    getServiceSummaries(),
    getProjectSummaries(),
    getArticleSummaries(),
  ]);

  const latestArticleMs = articles.reduce((max, article) => {
    const ms = new Date(article.publishedAt).getTime();
    return Number.isFinite(ms) && ms > max ? ms : max;
  }, 0);
  const stableModified = latestArticleMs
    ? new Date(latestArticleMs)
    : new Date("2026-01-01");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: stableModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: stableModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projects`, lastModified: stableModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/journal`, lastModified: stableModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: stableModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: stableModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: stableModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: stableModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/journal/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...articleRoutes];
}
