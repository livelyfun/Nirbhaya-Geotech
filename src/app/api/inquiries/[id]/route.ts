import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireCmsSession } from "@/lib/auth";
import { getSql } from "@/lib/db";
import { parseJsonBody } from "@/lib/http";

const PatchInquirySchema = z.object({
  status: z.enum(["new", "reviewed", "quoted", "archived"]).optional(),
  adminNotes: z.string().max(4000).optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  const numericId = Number.parseInt(id, 10);
  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  const parsedJson = await parseJsonBody(req);
  if (parsedJson.errorResponse) return parsedJson.errorResponse;
  const body = parsedJson.data;
  const parsed = PatchInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const sql = getSql();
  const existing = (await sql`
    SELECT id, status, admin_notes FROM inquiries WHERE id = ${numericId} LIMIT 1
  `) as Array<{ id: number; status: string; admin_notes: string }>;

  if (existing.length === 0) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  const nextStatus = parsed.data.status ?? existing[0].status;
  const nextNotes = parsed.data.adminNotes ?? existing[0].admin_notes;

  const updated = (await sql`
    UPDATE inquiries
    SET status = ${nextStatus}, admin_notes = ${nextNotes}, updated_at = NOW()
    WHERE id = ${numericId}
    RETURNING id, reference_code, full_name, organization, email, phone,
      service_slug, sector, site_location, project_scale, timeline,
      scope_notes, status, admin_notes, created_at, updated_at
  `) as Array<Record<string, unknown>>;

  return NextResponse.json({ ok: true, inquiry: updated[0] });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await params;
  const numericId = Number.parseInt(id, 10);
  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  const sql = getSql();
  await sql`DELETE FROM inquiries WHERE id = ${numericId}`;
  return NextResponse.json({ ok: true });
}
