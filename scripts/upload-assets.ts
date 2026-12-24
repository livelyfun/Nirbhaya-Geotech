import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import {
  buildMediaCdnUrl,
  detectImageDimensions,
  getMediaBucketName,
  getS3Client,
} from "../src/lib/aws-media";

export interface MediaManifestEntry {
  key: string;
  localPath: string;
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
  folder: string;
}

export type MediaManifest = Record<string, MediaManifestEntry>;

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "scripts", "media-manifest.json");

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

function sanitizeSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function collectAssets(): Array<{
  key: string;
  absPath: string;
  relPath: string;
  s3Key: string;
  folder: string;
  contentType: string;
  format: string;
}> {
  const items: Array<{
    key: string;
    absPath: string;
    relPath: string;
    s3Key: string;
    folder: string;
    contentType: string;
    format: string;
  }> = [];

  const imageExts = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

  const scanFlatDir = (relDir: string, urlPrefix: string, folder: string) => {
    const absDir = path.join(ROOT, relDir);
    if (!fs.existsSync(absDir)) return;
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!imageExts.has(ext)) continue;
      const normExt = ext === ".jpeg" ? ".jpg" : ext;
      const base = sanitizeSlug(path.basename(entry.name, ext));
      items.push({
        key: `${urlPrefix}/${entry.name}`,
        absPath: path.join(absDir, entry.name),
        relPath: path.join(relDir, entry.name),
        s3Key: `${folder}/${base}${normExt}`,
        folder,
        contentType: MIME_BY_EXT[ext] || "application/octet-stream",
        format: normExt.slice(1),
      });
    }
  };

  scanFlatDir("public/images", "/images", "nirbhaya/images");
  scanFlatDir("public/images/projects", "/images/projects", "nirbhaya/projects");
  scanFlatDir("public/brand", "/brand", "nirbhaya/brand");

  const ankitPortrait = path.join(ROOT, "project image", "Ankit Dahal.jpeg");
  if (fs.existsSync(ankitPortrait)) {
    items.push({
      key: "project image/Ankit Dahal.jpeg",
      absPath: ankitPortrait,
      relPath: "project image/Ankit Dahal.jpeg",
      s3Key: "nirbhaya/team/ankit-dahal.jpg",
      folder: "nirbhaya/team",
      contentType: "image/jpeg",
      format: "jpg",
    });
  }

  return items;
}

async function main() {
  const bucket = getMediaBucketName();
  const s3 = getS3Client();

  const force = process.argv.includes("--force");
  let manifest: MediaManifest = {};
  if (!force && fs.existsSync(MANIFEST_PATH)) {
    try {
      manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    } catch {
      manifest = {};
    }
  }

  const assets = collectAssets();
  console.log(`Found ${assets.length} assets to process for S3 bucket '${bucket}'.`);

  for (const asset of assets) {
    if (!force && manifest[asset.key]?.secureUrl && manifest[asset.key]?.publicId) {
      console.log(`  [skip] ${asset.key} -> ${manifest[asset.key].publicId}`);
      continue;
    }

    const body = fs.readFileSync(asset.absPath);
    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: asset.s3Key,
        Body: body,
        ContentType: asset.contentType,
        CacheControl: "public, max-age=31536000, immutable",
      })
    );

    const dims = detectImageDimensions(body, asset.contentType);
    const cdnUrl = buildMediaCdnUrl(asset.s3Key);

    manifest[asset.key] = {
      key: asset.key,
      localPath: asset.relPath,
      publicId: asset.s3Key,
      secureUrl: cdnUrl,
      width: dims.width,
      height: dims.height,
      format: asset.format,
      folder: asset.folder,
    };
    console.log(`  [uploaded] ${asset.key} -> ${asset.s3Key} (${dims.width}x${dims.height})`);
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Saved manifest to ${MANIFEST_PATH} (${Object.keys(manifest).length} entries).`);
}

main().catch((err) => {
  console.error("Asset upload failed:", err);
  process.exit(1);
});
