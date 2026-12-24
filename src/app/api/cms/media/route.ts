import { NextRequest, NextResponse } from "next/server";
import { requireCmsSession } from "@/lib/auth";
import { deleteImageFromS3 } from "@/lib/aws-media";
import { getSql } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const folder = searchParams.get("folder")?.trim() || "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    60,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "12", 10) || 12)
  );

  const sql = getSql();
  const rows = (await sql`
    SELECT id, cloudinary_public_id, secure_url, width, height, format, alt_text, folder, local_path, created_at
    FROM media_assets
    ORDER BY created_at DESC, id DESC
  `) as Array<{
    id: number;
    cloudinary_public_id: string;
    secure_url: string;
    width: number;
    height: number;
    format: string;
    alt_text: string;
    folder: string;
    local_path: string | null;
    created_at: string;
  }>;

  const filtered = rows.filter((r) => {
    if (folder && folder !== "all" && r.folder !== folder) return false;
    if (q) {
      const hay = `${r.cloudinary_public_id} ${r.alt_text} ${r.folder} ${r.local_path ?? ""}`.toLowerCase();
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
      publicId: r.cloudinary_public_id,
      url: r.secure_url,
      width: r.width,
      height: r.height,
      format: r.format,
      alt: r.alt_text,
      folder: r.folder,
      localPath: r.local_path,
      createdAt: r.created_at,
    }));

  const folders = Array.from(new Set(rows.map((r) => r.folder)));

  return NextResponse.json({
    items,
    folders,
    total,
    page: safePage,
    limit,
    totalPages,
  });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(req.url);
  const id = Number.parseInt(searchParams.get("id") || "", 10);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid media ID." }, { status: 400 });
  }

  const sql = getSql();
  const rows = (await sql`
    SELECT cloudinary_public_id FROM media_assets WHERE id = ${id} LIMIT 1
  `) as Array<{ cloudinary_public_id?: string }>;
  await sql`DELETE FROM media_assets WHERE id = ${id}`;

  const s3Key = rows[0]?.cloudinary_public_id;
  if (s3Key && s3Key.startsWith("nirbhaya/")) {
    try {
      await deleteImageFromS3(s3Key);
    } catch (err) {
      console.warn("Best-effort S3 delete failed:", s3Key, err);
    }
  }
  return NextResponse.json({ ok: true });
}
