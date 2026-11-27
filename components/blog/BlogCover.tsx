import ResponsiveImage from "@/components/ResponsiveImage";
import { ArrowUpRight, Check, Laptop, ShieldCheck } from 'lucide-react';

export function BlogCover({ category, image, large = false }: { category: string; image?: string | null; large?: boolean }) {
  const buying = category === 'Buying Guide' || category === 'Comparison';
  return <div className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-accent via-card to-primary/10 ${large ? 'min-h-[260px] sm:min-h-[340px]' : 'h-48'}`}>
    {image ? <ResponsiveImage src={image} alt="" width={800} height={500} sizes={large ? "(max-width: 768px) 100vw, 800px" : "(max-width: 640px) 100vw, 400px"} loading={large ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" /> : <>
      <div aria-hidden="true" className="absolute h-56 w-56 rounded-full border border-primary/15 bg-card/60" />
      <ResponsiveImage src="/assets/sell-laptop-cutout.webp" alt="" width={400} height={300} loading={large ? 'eager' : 'lazy'} className={`relative object-contain ${large ? 'h-60 w-80 p-4 sm:h-72' : 'h-40 w-56 p-3'}`} />
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-xl border border-primary/15 bg-card px-3 py-2 text-[11px] font-medium text-foreground shadow-sm">{buying ? <ShieldCheck aria-hidden="true" className="h-4 w-4 text-primary" /> : <Laptop aria-hidden="true" className="h-4 w-4 text-primary" />}{buying ? 'Choose with confidence' : 'A fresh start for your tech'}</div>
      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-primary/15 bg-card px-3 py-2 text-[11px] text-foreground shadow-sm"><Check aria-hidden="true" className="h-4 w-4 text-primary" />{buying ? 'Know what to check' : 'Know your next step'}<ArrowUpRight aria-hidden="true" className="h-3 w-3 text-primary" /></div>
    </>}
  </div>;
}
