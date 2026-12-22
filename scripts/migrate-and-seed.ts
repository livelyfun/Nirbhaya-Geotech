import "dotenv/config";
import crypto from "node:crypto";
import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { ARTICLES } from "../src/lib/cms/articles";
import {
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  SITE_SETTINGS,
  TEAM_MEMBERS,
} from "../src/lib/cms/mock-data";
import type { ArticleBlock, MediaAsset } from "../src/types/cms";
import type { CloudinaryManifest } from "./upload-assets";

dns.setDefaultResultOrder("ipv4first");

const ROOT = process.cwd();
const SCHEMA_PATH = path.join(ROOT, "db", "schema.sql");
const MANIFEST_PATH = path.join(ROOT, "scripts", "cloudinary-manifest.json");

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function loadManifest(): CloudinaryManifest {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) as CloudinaryManifest;
  } catch {
    return {};
  }
}

function enrichAsset(asset: MediaAsset, manifest: CloudinaryManifest): MediaAsset {
  const hit = manifest[asset.url];
  if (!hit) return asset;
  return {
    ...asset,
    publicId: hit.publicId,
    width: hit.width || asset.width,
    height: hit.height || asset.height,
  };
}

function enrichArticleBody(
  body: ArticleBlock[],
  manifest: CloudinaryManifest
): ArticleBlock[] {
  return body.map((block) => {
    if (block.type === "figure") {
      return {
        ...block,
        asset: enrichAsset(block.asset, manifest),
      };
    }
    return block;
  });
}

function splitSqlStatements(sqlText: string): string[] {
  return sqlText
    .split(/;\s*(?:\r?\n|$)/)
    .map((chunk) =>
      chunk
        .split(/\r?\n/)
        .filter((line) => !line.trim().startsWith("--"))
        .join("\n")
        .trim()
    )
    .filter(Boolean);
}

async function main() {
  const dbUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!dbUrl) {
    throw new Error("DATABASE_URL_UNPOOLED / DATABASE_URL not set in .env");
  }

  const sql = neon(dbUrl);
  const schemaSql = fs.readFileSync(SCHEMA_PATH, "utf8");
  const statements = splitSqlStatements(schemaSql);

  console.log(`Applying schema (${statements.length} statements)...`);
  for (const stmt of statements) {
    await sql.query(stmt);
  }

  const manifest = loadManifest();
  console.log(`Loaded Cloudinary manifest (${Object.keys(manifest).length} entries).`);

  // 1. Site settings
  await sql`
    INSERT INTO site_settings (key, value)
    VALUES ('site_settings', ${JSON.stringify(SITE_SETTINGS)}::jsonb)
    ON CONFLICT (key) DO NOTHING
  `;

  // 2. Admin config (never clobber runtime edits!)
  const initialPath = process.env.ADMIN_PATH || "/admin";
  const initialUser = process.env.ADMIN_USERNAME || "nirbhaya-admin";
  const initialPass = process.env.ADMIN_PASSWORD || "NirbhayaAdmin2026!";
  const passwordHash = hashPassword(initialPass);

  await sql`
    INSERT INTO cms_admin_config (id, admin_path, username, password_hash, session_version)
    VALUES (1, ${initialPath}, ${initialUser}, ${passwordHash}, 1)
    ON CONFLICT (id) DO NOTHING
  `;

  // 3. Services
  for (let i = 0; i < SERVICES.length; i++) {
    const s = SERVICES[i];
    const image = enrichAsset(s.image, manifest);
    await sql`
      INSERT INTO services (
        id, index_code, slug, title, short_title, summary, description,
        icon_name, featured, standards, field_methods, deliverables,
        equipment_used, ideal_for, image, sort_order, is_active
      ) VALUES (
        ${s.id}, ${s.index}, ${s.slug}, ${s.title}, ${s.shortTitle}, ${s.summary}, ${s.description},
        ${s.iconName}, ${s.featured}, ${JSON.stringify(s.standards)}::jsonb,
        ${JSON.stringify(s.fieldMethods)}::jsonb, ${JSON.stringify(s.deliverables)}::jsonb,
        ${JSON.stringify(s.equipmentUsed)}::jsonb, ${JSON.stringify(s.idealFor)}::jsonb,
        ${JSON.stringify(image)}::jsonb, ${i + 1}, TRUE
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // 4. Projects
  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
    const image = enrichAsset(p.image, manifest);
    await sql`
      INSERT INTO projects (
        id, slug, title, client, location, sector, year, featured, scope,
        services, summary, challenge, methodology, outcome, standards,
        key_findings, image, sort_order, is_active
      ) VALUES (
        ${p.id}, ${p.slug}, ${p.title}, ${p.client}, ${p.location}, ${p.sector}, ${p.year},
        ${p.featured}, ${p.scope}, ${JSON.stringify(p.services)}::jsonb, ${p.summary},
        ${p.challenge}, ${p.methodology}, ${p.outcome}, ${JSON.stringify(p.standards)}::jsonb,
        ${JSON.stringify(p.keyFindings)}::jsonb, ${JSON.stringify(image)}::jsonb, ${i + 1}, TRUE
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // 5. Articles
  for (const a of ARTICLES) {
    const cover = enrichAsset(a.cover, manifest);
    const body = enrichArticleBody(a.body, manifest);
    await sql`
      INSERT INTO articles (
        id, slug, title, excerpt, category, tags, published_at, reading_time,
        author_name, author_role, cover, featured, body, related_project_slug,
        related_service_slugs, seo, is_active
      ) VALUES (
        ${a.id}, ${a.slug}, ${a.title}, ${a.excerpt}, ${a.category},
        ${JSON.stringify(a.tags)}::jsonb, ${a.publishedAt}, ${a.readingTime},
        ${a.authorName}, ${a.authorRole}, ${JSON.stringify(cover)}::jsonb,
        ${a.featured}, ${JSON.stringify(body)}::jsonb, ${a.relatedProjectSlug ?? null},
        ${JSON.stringify(a.relatedServiceSlugs ?? [])}::jsonb,
        ${JSON.stringify(a.seo)}::jsonb, TRUE
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // 6. Team members
  const ankitEntry = manifest["project image/Ankit Dahal.jpeg"];
  for (let i = 0; i < TEAM_MEMBERS.length; i++) {
    const m = TEAM_MEMBERS[i];
    let image: MediaAsset | null = m.image ? enrichAsset(m.image, manifest) : null;
    if (m.id === "tm-01" && !image && ankitEntry) {
      image = {
        url: ankitEntry.secureUrl,
        publicId: ankitEntry.publicId,
        alt: `${m.name} — ${m.role}`,
        width: ankitEntry.width,
        height: ankitEntry.height,
      };
    }

    await sql`
      INSERT INTO team_members (
        id, name, role, motto, credentials, experience_years,
        specialization, bio, image, sort_order, is_active
      ) VALUES (
        ${m.id}, ${m.name}, ${m.role}, ${m.motto}, ${m.credentials},
        ${m.experienceYears}, ${m.specialization}, ${m.bio},
        ${image ? JSON.stringify(image) : null}::jsonb, ${i + 1}, TRUE
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // 7. Process steps
  for (let i = 0; i < PROCESS_STEPS.length; i++) {
    const ps = PROCESS_STEPS[i];
    await sql`
      INSERT INTO process_steps (step, code, title, summary, deliverable, sort_order)
      VALUES (${ps.step}, ${ps.code}, ${ps.title}, ${ps.summary}, ${ps.deliverable}, ${i + 1})
      ON CONFLICT (step) DO NOTHING
    `;
  }

  // 8. Media assets
  for (const entry of Object.values(manifest)) {
    await sql`
      INSERT INTO media_assets (
        cloudinary_public_id, secure_url, width, height, format, alt_text, folder, local_path
      ) VALUES (
        ${entry.publicId}, ${entry.secureUrl}, ${entry.width}, ${entry.height},
        ${entry.format}, ${entry.key}, ${entry.folder}, ${entry.localPath}
      )
      ON CONFLICT (cloudinary_public_id) DO NOTHING
    `;
  }

  console.log("Database schema migration and idempotent seed complete.");
}

main().catch((err) => {
  console.error("Migration & seed failed:", err);
  process.exit(1);
});
