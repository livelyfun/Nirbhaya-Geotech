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

export function isCloudinaryUrl(url: string): boolean {
  return CLOUDINARY_UPLOAD_RE.test(url);
}

/**
 * Returns the base Cloudinary asset URL (without baked-in width transforms) when
 * configured, or the local `/public` URL fallback.
 */
export function getBaseMediaUrl(asset: MediaAsset): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (cloudName && asset.publicId) {
    const cleanId = asset.publicId.replace(/^\/+/, "");
    return `https://res.cloudinary.com/${cloudName}/image/upload/${cleanId}`;
  }

  return asset.url;
}

/**
 * Builds a responsive Cloudinary delivery URL for `next/image`'s custom loader.
 * Strips any existing leading transformation segment (leaving version segments intact)
 * and caps the requested width at `options.width` when provided.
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
    `q_${options.quality ?? "auto:good"}`,
    `w_${targetWidth}`,
  ];
  if (options.height) transforms.push(`h_${options.height}`);
  transforms.push(`c_${options.crop ?? "limit"}`);

  return `${prefix}${marker}${transforms.join(",")}/${rest}`;
}

/**
 * Resolves an asset URL for Phase 1 local `/public` assets and Phase 2 Cloudinary assets.
 * When `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is configured and `asset.publicId` is present,
 * this automatically emits an optimized Cloudinary delivery URL with f_auto & q_auto.
 */
export function getMediaUrl(
  asset: MediaAsset,
  options: CloudinaryTransformOptions = {}
): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (cloudName && asset.publicId) {
    const transforms: string[] = [
      "f_auto",
      `q_${options.quality ?? "auto:good"}`,
    ];

    if (options.width) transforms.push(`w_${options.width}`);
    if (options.height) transforms.push(`h_${options.height}`);
    if (options.crop) transforms.push(`c_${options.crop}`);

    const cleanId = asset.publicId.replace(/^\/+/, "");
    return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms.join(",")}/${cleanId}`;
  }

  return asset.url;
}
