"use client";

import Link from "next/link";
import { Plus, ShieldCheck, Truck, Check } from "lucide-react";
import Header from "@/components/Header";
import MarketplaceFooter from "@/components/home/MarketplaceFooter";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MarketplaceSections from "@/components/home/MarketplaceSections";

function PhoneVisual() {
  return <div aria-hidden="true" className="relative h-[104px] w-[56px] rotate-[-14deg] rounded-[13px] border-[3px] border-secondary bg-secondary shadow-[7px_10px_10px_-5px_hsl(var(--foreground)/0.35)] sm:h-[160px] sm:w-[82px] sm:rounded-[20px] sm:border-4"><div className="absolute inset-0 overflow-hidden rounded-[9px] bg-primary sm:rounded-[15px]"><div className="absolute -bottom-3 -left-6 h-24 w-24 rounded-full border-[14px] border-white/20 sm:h-36 sm:w-36 sm:border-[22px]" /><div className="absolute -right-7 -top-6 h-20 w-20 rounded-full bg-white/15 sm:h-32 sm:w-32" /><div className="absolute left-1/2 top-1.5 h-1.5 w-5 -translate-x-1/2 rounded-full bg-secondary sm:w-8" /></div></div>;
}

function WatchVisual() {
  return <div aria-hidden="true" className="relative flex h-[110px] w-[66px] rotate-[15deg] items-center justify-center sm:h-[170px] sm:w-[100px]"><div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 rounded-lg bg-secondary shadow-lg sm:w-12" /><div className="relative flex h-[66px] w-[58px] items-center justify-center rounded-[19px] border-[3px] border-slate-400 bg-secondary shadow-[6px_7px_9px_-4px_hsl(var(--foreground)/0.4)] sm:h-[94px] sm:w-[82px] sm:rounded-[26px] sm:border-4"><div className="relative h-10 w-10 rounded-full border-[3px] border-primary sm:h-14 sm:w-14 sm:border-4"><span className="absolute left-1/2 top-1/2 h-3 w-0.5 origin-top -rotate-[140deg] rounded-full bg-white sm:h-4" /><span className="absolute left-1/2 top-1/2 h-3 w-0.5 origin-top rotate-[70deg] rounded-full bg-white sm:h-4" /></div><span className="absolute -right-1.5 top-5 h-3 w-1 rounded-r bg-slate-400" /></div></div>;
}

export function HomeClient() {
  return <div className="flex min-h-screen flex-col overflow-x-clip">
    <Header />
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-2 sm:px-8 sm:pb-16 sm:pt-4">
        <section aria-labelledby="home-heading" className="group relative isolate overflow-hidden rounded-[26px] bg-secondary text-white sm:rounded-[32px]">
          <picture>
            <source type="image/webp" srcSet="/assets/findused-studio-hero-480.webp 480w, /assets/findused-studio-hero-768.webp 768w, /assets/findused-studio-hero.webp 1122w" sizes="(min-width: 1152px) 1088px, calc(100vw - 32px)" />
          <img src="/assets/findused-studio-hero.webp" alt="Laptop, phone, smartwatch, and headphones photographed on clean blue studio platforms" width={1122} height={1402} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[center_45%] transition-transform duration-700 motion-safe:group-hover:scale-[1.025] sm:object-[center_60%]" />
          </picture>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-secondary/70 via-secondary/20 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 bg-transparent transition-colors duration-300 group-hover:bg-secondary/10 group-focus-within:bg-secondary/10" />
          <div className="relative flex min-h-[360px] flex-col items-start justify-between gap-10 p-6 min-[400px]:min-h-[390px] sm:min-h-[470px] sm:p-10 lg:min-h-[520px] lg:p-12">
            <div className="w-full max-w-[320px] text-left sm:max-w-lg">
              <h1 id="home-heading" className="max-w-[17ch] text-balance text-[1.875rem] font-bold leading-[1.15] tracking-tight min-[400px]:text-[2.125rem] sm:text-4xl lg:text-5xl">Buy &amp; Sell Used Items in Bangalore</h1>
              <p className="mt-3 max-w-[28ch] text-sm leading-6 text-white/90 sm:mt-4 sm:max-w-[34ch] sm:text-base sm:leading-7">Find something for your next chapter. Give something a new one.</p>
            </div>
            <a href="#choose-device" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-secondary shadow-sm transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-secondary">Explore devices</a>
          </div>
        </section>

        <section id="choose-device" aria-labelledby="devices-heading" className="scroll-mt-24 pt-7 sm:pt-10">
          <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5"><h2 id="devices-heading" className="text-xl font-bold tracking-tight sm:text-3xl">Start with what you want to sell.</h2><span className="hidden shrink-0 text-sm text-muted-foreground sm:block">Choose a category</span></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <Link href="/laptop" className="group relative isolate flex flex-col overflow-hidden rounded-[22px] bg-primary p-3 text-white shadow-[0_10px_24px_-12px_hsl(var(--primary)/0.5)] transition-all duration-300 hover:shadow-[0_16px_32px_-12px_hsl(var(--primary)/0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 sm:p-5">
              <span className="relative z-10 mb-1 inline-flex min-h-5 w-fit items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] font-semibold sm:text-xs"><Check className="h-3 w-3" aria-hidden="true" />Open for selling</span>
              <h3 className="relative z-10 whitespace-nowrap text-base font-bold leading-6 tracking-tight min-[360px]:text-lg sm:text-2xl">Sell Laptop</h3>
              <div aria-hidden="true" className="absolute -right-10 top-16 h-40 w-40 rounded-full border border-white/15 sm:right-6 sm:top-12 sm:h-56 sm:w-56" />
              <div className="relative my-1 flex h-28 w-full shrink-0 items-center justify-center sm:my-3 sm:h-40"><img src="/assets/sell-laptop-cutout.webp" alt="" width={240} height={180} className="h-28 w-36 max-w-none object-contain drop-shadow-lg transition-transform duration-300 motion-safe:group-hover:-translate-y-1 sm:h-40 sm:w-56" /></div>
              <span className="relative z-10 mt-auto flex min-h-10 items-center justify-between gap-2 border-t border-white/25 pt-2 text-xs font-semibold sm:text-sm">Explore laptops<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-primary"><Plus className="h-4 w-4" aria-hidden="true" /></span></span>
            </Link>
            {[{title:'Sell Mobile',subtitle:'Mobile phones',visual:<PhoneVisual />,tone:'bg-muted/80'},{title:'Sell Watches',subtitle:'Smartwatches',visual:<WatchVisual />,tone:'bg-muted/80'},{title:'Other Devices',subtitle:'More tech categories',visual:<img src="/assets/sell-desktop-cutout.webp" alt="" width={240} height={180} loading="lazy" className="h-28 w-36 object-contain sm:h-40 sm:w-56" />,tone:'bg-muted/80'}].map(({title,subtitle,visual,tone})=><article key={title} aria-label={title+', coming soon'} className={'relative flex flex-col overflow-hidden rounded-[22px] border border-primary/10 p-3 sm:p-5 '+tone}>
              <span className="relative z-10 mb-1 inline-flex min-h-5 w-fit items-center gap-1.5 text-[10px] font-medium text-muted-foreground sm:text-xs">Coming soon</span>
              <h3 className="relative z-10 text-base font-bold leading-6 tracking-tight text-foreground/70 min-[360px]:text-lg sm:text-2xl">{title}</h3>
              <div aria-hidden="true" className="absolute -right-10 top-16 h-40 w-40 rounded-full border border-primary/10 sm:right-6 sm:top-12 sm:h-56 sm:w-56" />
              <div className="relative my-1 flex h-28 w-full shrink-0 items-center justify-center sm:my-3 sm:h-40"><div className="opacity-70 grayscale-[0.6]">{visual}</div></div>
              <span className="relative z-10 mt-auto flex min-h-10 items-center justify-between gap-2 border-t border-primary/10 pt-2 text-xs text-muted-foreground sm:text-sm">{subtitle}</span>
            </article>)}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:mt-7 sm:text-sm"><span className="inline-flex items-center gap-1.5"><Truck className="h-4 w-4 text-primary" aria-hidden="true" />Bangalore pickups</span><span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />You approve the offer</span></div>
        </section>

      </div>
      <MarketplaceSections />
    </main>
    <MarketplaceFooter />
    <WhatsAppFloat />
  </div>;
}
