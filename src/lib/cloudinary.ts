import type { MediaAsset } from "@/types/cms";

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "scale" | "limit";
  quality?: "auto" | "auto:good" | "auto:best" | string;
}

const CLOUDINARY_UPLOAD_RE =
  /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

const CLOUDINARY_TRANSFORM_SEGMENT_RE =
  /^(?:[a-z]{1,2}_[^/,]+(?:,[a-z]{1,2}_[^/,]+)*)$/;

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

export function isCloudinaryUrl(url: string): boolean {
  return CLOUDINARY_UPLOAD_RE.test(url);
}

function getAwsCdnBase(): string {
  return (process.env.NEXT_PUBLIC_AWS_MEDIA_CDN_URL || "").replace(/\/+$/, "");
}

function resolveAwsCdnFromAsset(asset: MediaAsset): string | null {
  const cdnBase = getAwsCdnBase();
  if (!cdnBase || !asset.publicId) return null;

  let cleanId = asset.publicId.replace(/^\/+/, "");
  if (!IMAGE_EXT_RE.test(cleanId)) {
    const urlPath = (asset.url || "").split("?")[0];
    const match = urlPath.match(IMAGE_EXT_RE);
    const ext = match ? match[0].toLowerCase() : ".jpg";
    cleanId = `${cleanId}${ext === ".jpeg" ? ".jpg" : ext}`;
  }
  return `${cdnBase}/${cleanId}`;
}

/**
 * Returns the base media asset URL preferring AWS CloudFront CDN URLs
 * (`NEXT_PUBLIC_AWS_MEDIA_CDN_URL`), or the direct HTTPS URL / local `/public` fallback.
 */
export function getBaseMediaUrl(asset: MediaAsset): string {
  if (
    asset.url &&
    /^https:\/\//i.test(asset.url) &&
    !isCloudinaryUrl(asset.url)
  ) {
    return asset.url;
  }

  const cdnUrl = resolveAwsCdnFromAsset(asset);
  if (cdnUrl) {
    return cdnUrl;
  }

  return asset.url;
}

/**
 * Kept for backward compatibility with legacy Cloudinary URLs if ever encountered.
 */
export function buildCloudinaryLoaderUrl(
  src: string,
  width: number,
  options: CloudinaryTransformOptions = {}
): string {
  const marker = "/image/upload/";
  const idx = src.indexOf(marker);
  if (idx === -1) return src;

  const prefix = src.slice(0, idx);
  let rest = src.slice(idx + marker.length).replace(/^\/+/, "");

  const slashIdx = rest.indexOf("/");
  if (slashIdx !== -1) {
    const firstSegment = rest.slice(0, slashIdx);
    if (
      !/^v\d+$/.test(firstSegment) &&
      CLOUDINARY_TRANSFORM_SEGMENT_RE.test(firstSegment)
    ) {
      rest = rest.slice(slashIdx + 1);
    }
  }

  const targetWidth = options.width ? Math.min(width, options.width) : width;
  const transforms: string[] = [
    "f_auto",
    `q_${options.quality ?? "auto"}`,
    `w_${targetWidth}`,
  ];
  if (options.height) transforms.push(`h_${options.height}`);
  transforms.push(`c_${options.crop ?? "limit"}`);

  return `${prefix}${marker}${transforms.join(",")}/${rest}`;
}

/**
 * Resolves a media asset URL to AWS CloudFront CDN (or direct URL / local `/public` fallback).
 */
export function getMediaUrl(
  asset: MediaAsset,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _options: CloudinaryTransformOptions = {}
): string {
  return getBaseMediaUrl(asset);
}
