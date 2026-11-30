import { cn } from "@/lib/utils";

export function EnhancedPicture({
  webp,
  jpg,
  alt,
  className,
  imgClassName,
  width = 1280,
  height = 960,
  priority = false,
}: {
  webp: string;
  jpg?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const fallback = jpg ?? webp.replace(/\.webp$/i, ".jpg");
  return (
    <picture className={cn("block", className)}>
      {webp.endsWith(".webp") ? <source srcSet={webp} type="image/webp" /> : null}
      <img
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </picture>
  );
}
