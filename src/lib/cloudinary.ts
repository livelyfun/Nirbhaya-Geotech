import type { MediaAsset } from "@/types/cms";

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "scale" | "limit";
  quality?: "auto" | "auto:good" | "auto:best" | string;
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
