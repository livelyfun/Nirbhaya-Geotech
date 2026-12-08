import Image, { type ImageProps } from "next/image";
import { getMediaUrl, type CloudinaryTransformOptions } from "@/lib/cloudinary";
import type { MediaAsset } from "@/types/cms";

interface MediaImageProps
  extends Omit<ImageProps, "src" | "alt" | "width" | "height"> {
  asset: MediaAsset;
  cloudinaryOptions?: CloudinaryTransformOptions;
  fill?: boolean;
}

export function MediaImage({
  asset,
  cloudinaryOptions,
  fill = false,
  className,
  ...rest
}: MediaImageProps) {
  const src = getMediaUrl(asset, cloudinaryOptions);

  if (fill) {
    return (
      <Image
        src={src}
        alt={asset.alt}
        fill
        className={className}
        {...rest}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      className={className}
      {...rest}
    />
  );
}
