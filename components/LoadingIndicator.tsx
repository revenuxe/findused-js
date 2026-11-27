import BrandLogo from "@/components/BrandLogo";
export default function LoadingIndicator({ label = "Loading your page…" }: { label?: string }) {
  return <div role="status" className="flex flex-col items-center gap-4 py-6">
    <BrandLogo priority className="w-40 motion-safe:animate-pulse" />
    <div aria-hidden="true" className="flex gap-1.5">{[0, 1, 2].map(i => <span key={i} className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />)}</div>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>;
}
