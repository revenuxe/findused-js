import { cn } from "@/lib/utils";

/** Keep the supplied wordmark legible on both light and dark surfaces. */
export default function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return <img
    src="/assets/findused-logo-480.webp"
    srcSet="/assets/findused-logo-480.webp 480w, /assets/findused-logo.webp 1148w"
    sizes="(min-width: 768px) 192px, 144px"
    alt="FindUsed"
    width={1148}
    height={344}
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : "auto"}
    className={cn("h-auto shrink-0 object-contain dark:rounded-lg dark:bg-white dark:p-2", className)}
  />;
}
