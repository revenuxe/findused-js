import Image from "next/image";
import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "srcSet"> & {
  src: string;
  width?: number;
  height?: number;
};

/** Resize supported raster images; keep SVGs and custom external URLs working. */
export default function ResponsiveImage({ src, width, height, sizes = "(max-width: 640px) 50vw, 320px", fetchPriority, loading = "lazy", alt = "", ...props }: Props) {
  if (!src) return null;
  let supported = src.startsWith("/") && !src.startsWith("//");
  if (!supported) {
    try {
      const url = new URL(src);
      supported = url.protocol === "https:" && ["jwjditjqyojeyjntsvyh.supabase.co", "findused.in", "images.unsplash.com", "upload.wikimedia.org"].includes(url.hostname);
    } catch { /* Blob previews and custom URLs can render without the optimizer. */ }
  }
  const vector = /\.svg(?:[?#]|$)/i.test(src);
  if (vector || !supported) return <img {...props} src={src} alt={alt} width={width} height={height} loading={loading} fetchPriority={fetchPriority} />;
  return <Image {...props} src={src} alt={alt} width={width || 768} height={height || 512} sizes={sizes}
    priority={fetchPriority === "high"} loading={fetchPriority === "high" ? undefined : loading}
    quality={82} />;
}
