import crypto from "node:crypto";
import path from "node:path";
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

let cachedS3Client: S3Client | null = null;

export function getAwsRegion(): string {
  return process.env.NIRBHAYA_AWS_REGION || "ap-south-1";
}

export function getMediaBucketName(): string {
  const bucket = process.env.NIRBHAYA_AWS_S3_BUCKET;
  if (!bucket) {
    throw new Error(
      "NIRBHAYA_AWS_S3_BUCKET is not configured. Check environment variables."
    );
  }
  return bucket;
}

export function getMediaCdnBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_AWS_MEDIA_CDN_URL || "";
  return raw.replace(/\/+$/, "");
}

export function buildMediaCdnUrl(s3Key: string): string {
  const base = getMediaCdnBaseUrl();
  const cleanKey = s3Key.replace(/^\/+/, "");
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_AWS_MEDIA_CDN_URL is not configured. Check environment variables."
    );
  }
  return `${base}/${cleanKey}`;
}

export function getS3Client(): S3Client {
  if (!cachedS3Client) {
    const region = getAwsRegion();
    const accessKeyId = process.env.NIRBHAYA_AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.NIRBHAYA_AWS_SECRET_ACCESS_KEY;

    cachedS3Client = new S3Client({
      region,
      ...(accessKeyId && secretAccessKey
        ? { credentials: { accessKeyId, secretAccessKey } }
        : {}),
    });
  }
  return cachedS3Client;
}

function sanitizeSegment(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function inferExtension(originalName: string, contentType: string): string {
  const ext = path.extname(originalName).toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"].includes(ext)) {
    return ext === ".jpeg" ? ".jpg" : ext;
  }
  switch (contentType.toLowerCase()) {
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "image/avif":
      return ".avif";
    case "image/gif":
      return ".gif";
    case "image/jpeg":
    default:
      return ".jpg";
  }
}

export function detectImageDimensions(
  buffer: Buffer,
  contentType: string
): { width: number; height: number } {
  try {
    // PNG: 8-byte signature + IHDR chunk (width at 16, height at 20, big-endian uint32)
    if (
      buffer.length >= 24 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    ) {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width > 0 && height > 0) return { width, height };
    }

    // GIF: "GIF87a" or "GIF89a" (width at 6, height at 8, little-endian uint16)
    if (
      buffer.length >= 10 &&
      buffer[0] === 0x47 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46
    ) {
      const width = buffer.readUInt16LE(6);
      const height = buffer.readUInt16LE(8);
      if (width > 0 && height > 0) return { width, height };
    }

    // WebP: RIFF....WEBP
    if (
      buffer.length >= 30 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    ) {
      const chunk = buffer.toString("ascii", 12, 16);
      if (chunk === "VP8 " && buffer.length >= 30) {
        const width = buffer.readUInt16LE(26) & 0x3fff;
        const height = buffer.readUInt16LE(28) & 0x3fff;
        if (width > 0 && height > 0) return { width, height };
      } else if (chunk === "VP8L" && buffer.length >= 25) {
        const bits = buffer.readUInt32LE(21);
        const width = (bits & 0x3fff) + 1;
        const height = ((bits >> 14) & 0x3fff) + 1;
        if (width > 0 && height > 0) return { width, height };
      } else if (chunk === "VP8X" && buffer.length >= 30) {
        const width = 1 + buffer.readUIntLE(24, 3);
        const height = 1 + buffer.readUIntLE(27, 3);
        if (width > 0 && height > 0) return { width, height };
      }
    }

    // JPEG: scan for SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15 markers
    if (
      buffer.length >= 4 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      (contentType.includes("jpeg") || contentType.includes("jpg") || true)
    ) {
      let offset = 2;
      while (offset + 9 < buffer.length) {
        if (buffer[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buffer[offset + 1];
        if (marker === 0xff) {
          offset++;
          continue;
        }
        if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
          offset += 2;
          continue;
        }
        const segmentLen = buffer.readUInt16BE(offset + 2);
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          if (width > 0 && height > 0) return { width, height };
          break;
        }
        if (segmentLen < 2) break;
        offset += 2 + segmentLen;
      }
    }
  } catch {
    // Fallback below
  }

  return { width: 1200, height: 800 };
}

export async function uploadImageToS3(params: {
  buffer: Buffer;
  contentType: string;
  folder: string;
  originalName: string;
}): Promise<{
  key: string;
  url: string;
  width: number;
  height: number;
  format: string;
}> {
  const bucket = getMediaBucketName();
  const s3 = getS3Client();

  const safeFolder = params.folder.startsWith("nirbhaya")
    ? params.folder.replace(/[^a-zA-Z0-9/_-]/g, "").replace(/\/+$/, "")
    : "nirbhaya/uploads";
  const ext = inferExtension(params.originalName, params.contentType);
  const rawBase = path.basename(params.originalName, path.extname(params.originalName));
  const baseName = sanitizeSegment(rawBase) || "asset";
  const suffix = crypto.randomBytes(4).toString("hex");
  const key = `${safeFolder}/${baseName}-${suffix}${ext}`;

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: params.buffer,
      ContentType: params.contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  const dims = detectImageDimensions(params.buffer, params.contentType);

  return {
    key,
    url: buildMediaCdnUrl(key),
    width: dims.width,
    height: dims.height,
    format: ext.replace(/^\./, ""),
  };
}

export async function deleteImageFromS3(s3Key: string): Promise<void> {
  const cleanKey = s3Key.replace(/^\/+/, "");
  if (!cleanKey.startsWith("nirbhaya/")) {
    return;
  }
  const bucket = getMediaBucketName();
  const s3 = getS3Client();
  await s3.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: cleanKey,
    })
  );
}
