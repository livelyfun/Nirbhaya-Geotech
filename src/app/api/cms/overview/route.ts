import { NextResponse } from "next/server";
import { requireCmsSession } from "@/lib/auth";
import { getSql } from "@/lib/db";

export async function GET() {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const sql = getSql();
  const [countsRow] = (await sql`
    SELECT
      (SELECT COUNT(*)::int FROM projects WHERE is_active = TRUE) AS projects_count,
      (SELECT COUNT(*)::int FROM services WHERE is_active = TRUE) AS services_count,
      (SELECT COUNT(*)::int FROM articles WHERE is_active = TRUE) AS articles_count,
      (SELECT COUNT(*)::int FROM team_members WHERE is_active = TRUE) AS team_count,
      (SELECT COUNT(*)::int FROM media_assets) AS media_count,
      (SELECT COUNT(*)::int FROM inquiries) AS inquiries_total,
      (SELECT COUNT(*)::int FROM inquiries WHERE status = 'new') AS inquiries_new
  `) as Array<{
    projects_count: number;
    services_count: number;
    articles_count: number;
    team_count: number;
    media_count: number;
    inquiries_total: number;
    inquiries_new: number;
  }>;

  const recentInquiries = (await sql`
    SELECT id, reference_code, full_name, organization, email, phone,
      service_slug, sector, site_location, status, created_at
    FROM inquiries
    ORDER BY created_at DESC, id DESC
    LIMIT 6
  `) as Array<Record<string, unknown>>;

  return NextResponse.json({
    counts: {
      projects: countsRow?.projects_count ?? 0,
      services: countsRow?.services_count ?? 0,
      articles: countsRow?.articles_count ?? 0,
      team: countsRow?.team_count ?? 0,
      media: countsRow?.media_count ?? 0,
      inquiriesTotal: countsRow?.inquiries_total ?? 0,
      inquiriesNew: countsRow?.inquiries_new ?? 0,
    },
    recentInquiries: recentInquiries.map((r) => ({
      id: r.id,
      referenceCode: r.reference_code,
      fullName: r.full_name,
      organization: r.organization,
      email: r.email,
      phone: r.phone,
      serviceSlug: r.service_slug,
      sector: r.sector,
      siteLocation: r.site_location,
      status: r.status,
      createdAt: r.created_at,
    })),
    adminPath: auth.session.adminPath,
    username: auth.session.username,
  });
}
