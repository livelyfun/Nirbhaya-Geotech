import dns from "node:dns";
import { NextRequest, NextResponse } from "next/server";
import { requireCmsSession } from "@/lib/auth";
import { getConfiguredCloudinary } from "@/lib/cloudinary-server";
import { getSql } from "@/lib/db";

dns.setDefaultResultOrder("ipv4first");

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(req: NextRequest) {
  const auth = await requireCmsSession();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return NextResponse.json(
        { error: "Invalid multipart form data." },
        { status: 400 }
      );
    }
    const file = formData.get("file");
    const altText = String(formData.get("altText") || "").trim();
    const rawFolder = String(formData.get("folder") || "nirbhaya/uploads").trim();
    const folder = rawFolder.startsWith("nirbhaya")
      ? rawFolder.replace(/[^a-zA-Z0-9/_-]/g, "")
      : "nirbhaya/uploads";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Image file is required." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image uploads are supported." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds maximum size of 10 MB." },
        { status: 400 }
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const dataUri = `data:${file.type};base64,${buf.toString("base64")}`;
    const cloudinary = getConfiguredCloudinary();

    const uploaded = await cloudinary.uploader.upload(dataUri, {
      folder,
      resource_type: "image",
    });

    const finalAlt =
      altText ||
      file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") ||
      "Nirbhaya Geotech project asset";

    const sql = getSql();
    const [row] = (await sql`
      INSERT INTO media_assets (
        cloudinary_public_id, secure_url, width, height, format, alt_text, folder
      ) VALUES (
        ${uploaded.public_id}, ${uploaded.secure_url},
        ${uploaded.width || 1200}, ${uploaded.height || 800},
        ${uploaded.format || "jpg"}, ${finalAlt}, ${folder}
      )
      ON CONFLICT (cloudinary_public_id) DO UPDATE SET
        secure_url = EXCLUDED.secure_url,
        width = EXCLUDED.width,
        height = EXCLUDED.height,
        format = EXCLUDED.format,
        alt_text = EXCLUDED.alt_text,
        folder = EXCLUDED.folder
      RETURNING id, cloudinary_public_id, secure_url, width, height, format, alt_text, folder, created_at
    `) as Array<Record<string, unknown>>;

    return NextResponse.json(
      {
        ok: true,
        asset: {
          id: row.id,
          publicId: row.cloudinary_public_id,
          url: row.secure_url,
          width: row.width,
          height: row.height,
          format: row.format,
          alt: row.alt_text,
          folder: row.folder,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/cms/upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload image to Cloudinary." },
      { status: 500 }
    );
  }
}
