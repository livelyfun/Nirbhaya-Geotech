import { cacheLife } from "next/cache";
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
  ArticleCategory,
  ProcessStep,
  Project,
  Service,
  SiteSettings,
  TeamMember,
} from "@/types/cms";

/**
 * Phase 1 CMS-Ready Repository Layer
 * ----------------------------------
 * All UI routes read exclusively through these async functions.
 * In Phase 2, replace the return statements with `@neondatabase/serverless` SQL queries
 * while preserving the exact return types and function signatures.
 */

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  return SITE_SETTINGS;
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  return SERVICES;
}

export async function getFeaturedServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  return SERVICES.filter((service) => service.featured);
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | undefined> {
  "use cache";
  cacheLife("hours");
  return SERVICES.find((service) => service.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  return PROJECTS;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  return PROJECTS.filter((project) => project.featured);
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  "use cache";
  cacheLife("hours");
  return PROJECTS.find((project) => project.slug === slug);
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  return [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getFeaturedArticle(): Promise<Article | undefined> {
  "use cache";
  cacheLife("hours");
  return ARTICLES.find((article) => article.featured) ?? ARTICLES[0];
}

export async function getArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  "use cache";
  cacheLife("hours");
  return ARTICLES.find((article) => article.slug === slug);
}

export async function getArticleCategories(): Promise<ArticleCategory[]> {
  "use cache";
  cacheLife("hours");
  return Array.from(new Set(ARTICLES.map((article) => article.category)));
}

export async function getRelatedArticles(
  slug: string,
  limit = 2
): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  const current = ARTICLES.find((article) => article.slug === slug);
  if (!current) return ARTICLES.slice(0, limit);

  const sameCategory = ARTICLES.filter(
    (article) =>
      article.slug !== slug && article.category === current.category
  );
  const others = ARTICLES.filter(
    (article) =>
      article.slug !== slug && article.category !== current.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("hours");
  return TEAM_MEMBERS;
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  "use cache";
  cacheLife("hours");
  return PROCESS_STEPS;
}
