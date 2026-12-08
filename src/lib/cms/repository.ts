import { cacheLife } from "next/cache";
import {
  EQUIPMENT_FLEET,
  LAB_TESTS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  SITE_SETTINGS,
  TEAM_MEMBERS,
} from "./mock-data";
import type {
  EquipmentItem,
  LabTestItem,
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

export async function getLabTests(): Promise<LabTestItem[]> {
  "use cache";
  cacheLife("hours");
  return LAB_TESTS;
}

export async function getEquipment(): Promise<EquipmentItem[]> {
  "use cache";
  cacheLife("hours");
  return EQUIPMENT_FLEET;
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
