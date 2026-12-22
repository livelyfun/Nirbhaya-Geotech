import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireCmsSession } from "@/lib/auth";
import { getSql } from "@/lib/db";
import { parseJsonBody } from "@/lib/http";

const InquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required (min 2 chars).").max(160),
  organization: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().email("Please enter a valid work email address.").max(180),
  phone: z.string().trim().min(6, "Phone number is required.").max(40),
  serviceSlug: z.string().trim().min(1, "Primary service is required.").max(120),
  sector: z.enum([
    "Residential",
    "Commercial",
    "Hospitality",
    "Institutional",
    "Infrastructure",
    "Other",
  ]),
  siteLocation: z
    .string()
    .trim()
    .min(2, "Site location & district is required.")
    .max(200),
  projectScale: z.string().trim().min(1).max(160),
  timeline: z.string().trim().min(1).max(160),
  scopeNotes: z.string().trim().max(4000).optional().default(""),
});

export async function POST(req: NextRequest) {
  try {
    const parsedJson = await parseJsonBody(req);
    if (parsedJson.errorResponse) return parsedJson.errorResponse;
    const body = parsedJson.data;
    const parsed = InquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid inquiry payload." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const sql = getSql();
    const year = new Date().getFullYear();

    let inserted: Record<string, unknown> | null = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      const rand = crypto.randomInt(1000, 10000);
      const refCode = `NGE-${year}-${rand}`;
      try {
        const rows = (await sql`
          INSERT INTO inquiries (
            reference_code, full_name, organization, email, phone,
            service_slug, sector, site_location, project_scale,
            timeline, scope_notes, status
          ) VALUES (
            ${refCode}, ${data.fullName}, ${data.organization}, ${data.email}, ${data.phone},
            ${data.serviceSlug}, ${data.sector}, ${data.siteLocation}, ${data.projectScale},
            ${data.timeline}, ${data.scopeNotes}, 'new'
          )
          RETURNING id, reference_code, full_name, organization, email, phone,
            service_slug, sector, site_location, project_scale, timeline,
            scope_notes, status, admin_notes, created_at, updated_at
        `) as Array<Record<string, unknown>>;
        inserted = rows[0] ?? null;
        break;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "";
        if (!msg.includes("unique") || attempt === 4) {
          throw err;
        }
      }
    }

    if (!inserted) {
      return NextResponse.json(
        { error: "Unable to record inquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceCode: inserted.reference_code,
        inquiry: inserted,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to submit inquiry. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status")?.trim() || "";
  const sector = searchParams.get("sector")?.trim() || "";
  const serviceSlug = searchParams.get("serviceSlug")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "10", 10) || 10)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT id, reference_code, full_name, organization, email, phone,
      service_slug, sector, site_location, project_scale, timeline,
      scope_notes, status, admin_notes, created_at, updated_at
    FROM inquiries
    ORDER BY created_at DESC, id DESC
  `) as Array<{
    id: number;
    reference_code: string;
    full_name: string;
    organization: string;
    email: string;
    phone: string;
    service_slug: string;
    sector: string;
    site_location: string;
    project_scale: string;
    timeline: string;
    scope_notes: string;
    status: string;
    admin_notes: string;
    created_at: string;
    updated_at: string;
  }>;

  const filtered = rows.filter((row) => {
    if (status && status !== "all" && row.status !== status) return false;
    if (sector && sector !== "All" && row.sector !== sector) return false;
    if (serviceSlug && serviceSlug !== "all" && row.service_slug !== serviceSlug) {
      return false;
    }
    if (q) {
      const hay = [
        row.reference_code,
        row.full_name,
        row.organization,
        row.email,
        row.phone,
        row.site_location,
        row.scope_notes,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const offset = (safePage - 1) * limit;
  const items = filtered.slice(offset, offset + limit).map((r) => ({
    id: r.id,
    referenceCode: r.reference_code,
    fullName: r.full_name,
    organization: r.organization,
    email: r.email,
    phone: r.phone,
    serviceSlug: r.service_slug,
    sector: r.sector,
    siteLocation: r.site_location,
    projectScale: r.project_scale,
    timeline: r.timeline,
    scopeNotes: r.scope_notes,
    status: r.status,
    adminNotes: r.admin_notes,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));

  return NextResponse.json({
    items,
    total,
    page: safePage,
    limit,
    totalPages,
  });
}
