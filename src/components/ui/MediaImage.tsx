"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import {
  buildCloudinaryLoaderUrl,
  getBaseMediaUrl,
  isCloudinaryUrl,
  type CloudinaryTransformOptions,
} from "@/lib/cloudinary";
import type { MediaAsset } from "@/types/cms";

interface MediaImageProps
  extends Omit<ImageProps, "src" | "alt" | "width" | "height"> {
  asset: MediaAsset;
  cloudinaryOptions?: CloudinaryTransformOptions;
  fill?: boolean;
}

function inferCloudinaryOptions(
  asset: MediaAsset,
  fill: boolean,
  sizes?: string,
  shouldPreload?: boolean,
  explicit?: CloudinaryTransformOptions
): CloudinaryTransformOptions {
  if (explicit?.width || explicit?.height) {
    return {
      crop: "limit",
      ...explicit,
    };
  }

  let targetWidth = Math.min(asset.width || 1200, 1200);
  if (fill) {
    if (shouldPreload || sizes === "100vw" || sizes?.includes("1280px")) {
      targetWidth = 1440;
    } else if (
      sizes?.includes("66vw") ||
      sizes?.includes("58vw") ||
      sizes?.includes("50vw")
    ) {
      targetWidth = 1080;
    } else if (
      sizes?.includes("42vw") ||
      sizes?.includes("33vw") ||
      sizes?.includes("25vw")
    ) {
      targetWidth = 800;
    }
  }

  return {
    width: targetWidth,
    crop: "limit",
    ...explicit,
  };
}

export function MediaImage({
  asset,
  cloudinaryOptions,
  fill = false,
  className,
  sizes,
  priority,
  preload,
  loading,
  fetchPriority,
  ...rest
}: MediaImageProps) {
  const shouldPreload = Boolean(preload ?? priority);
  const resolvedOptions = inferCloudinaryOptions(
    asset,
    fill,
    sizes,
    shouldPreload,
    cloudinaryOptions
  );
  const baseSrc = getBaseMediaUrl(asset);
  const useCloudinaryLoader = isCloudinaryUrl(baseSrc);
  const loader: ImageLoader | undefined = useCloudinaryLoader
    ? ({ src, width }) =>
        buildCloudinaryLoaderUrl(src, width, resolvedOptions)
    : undefined;

  // Next.js 16 rule: do not combine `preload` with `loading` or `fetchPriority`.
  // Using `loading="eager"` + `fetchPriority="high"` ensures mobile Chrome
  // prioritizes the LCP image over scripts, fonts, and lower-priority images.
  const loadingProps = shouldPreload
    ? { loading: "eager" as const, fetchPriority: "high" as const }
    : {
        ...(loading ? { loading } : {}),
        ...(fetchPriority ? { fetchPriority } : {}),
      };

  if (fill) {
    return (
      <Image
        src={baseSrc}
        alt={asset.alt}
        fill
        sizes={sizes}
        loader={loader}
        className={className}
        {...loadingProps}
        {...rest}
      />
    );
  }

  return (
    <Image
      src={baseSrc}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      loader={loader}
      className={className}
      {...loadingProps}
      {...rest}
    />
  );
}
