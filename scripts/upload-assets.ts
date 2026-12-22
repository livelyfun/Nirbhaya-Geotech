import "dotenv/config";
import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { v2 as cloudinary } from "cloudinary";

dns.setDefaultResultOrder("ipv4first");

export interface CloudinaryManifestEntry {
  key: string;
  localPath: string;
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
  folder: string;
}

export type CloudinaryManifest = Record<string, CloudinaryManifestEntry>;

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "scripts", "cloudinary-manifest.json");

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
  publicId: string;
  folder: string;
}> {
  const items: Array<{
    key: string;
    absPath: string;
    relPath: string;
    publicId: string;
    folder: string;
  }> = [];

  const imageExts = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

  const scanFlatDir = (relDir: string, urlPrefix: string, cloudFolder: string) => {
    const absDir = path.join(ROOT, relDir);
    if (!fs.existsSync(absDir)) return;
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!imageExts.has(ext)) continue;
      const base = sanitizeSlug(path.basename(entry.name, ext));
      items.push({
        key: `${urlPrefix}/${entry.name}`,
        absPath: path.join(absDir, entry.name),
        relPath: path.join(relDir, entry.name),
        publicId: `${cloudFolder}/${base}`,
        folder: cloudFolder,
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
      publicId: "nirbhaya/team/ankit-dahal",
      folder: "nirbhaya/team",
    });
  }

  return items;
}

async function main() {
  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Missing Cloudinary credentials in .env (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)"
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const force = process.argv.includes("--force");
  let manifest: CloudinaryManifest = {};
  if (!force && fs.existsSync(MANIFEST_PATH)) {
    try {
      manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    } catch {
      manifest = {};
    }
  }

  const assets = collectAssets();
  console.log(`Found ${assets.length} assets to process for Cloudinary folder 'nirbhaya'.`);

  for (const asset of assets) {
    if (!force && manifest[asset.key]?.secureUrl && manifest[asset.key]?.publicId) {
      console.log(`  [skip] ${asset.key} -> ${manifest[asset.key].publicId}`);
      continue;
    }

    const res = await cloudinary.uploader.upload(asset.absPath, {
      public_id: asset.publicId,
      overwrite: true,
      resource_type: "image",
      invalidate: true,
    });

    manifest[asset.key] = {
      key: asset.key,
      localPath: asset.relPath,
      publicId: res.public_id,
      secureUrl: res.secure_url,
      width: res.width,
      height: res.height,
      format: res.format,
      folder: asset.folder,
    };
    console.log(
      `  [uploaded] ${asset.key} -> ${res.public_id} (${res.width}x${res.height})`
    );
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Saved manifest to ${MANIFEST_PATH} (${Object.keys(manifest).length} entries).`);
}

main().catch((err) => {
  console.error("Asset upload failed:", err);
  process.exit(1);
});
