"use client";

import { Laptop, FileText, Check } from "lucide-react";
import { whatsappUrl } from "@/lib/business-contact";

interface Props { category: "laptop" | "desktop"; onEvaluate: () => void; onForm: () => void; }

export function SellMethodSelector({ category, onEvaluate, onForm }: Props) {
  const url = whatsappUrl(`Hi FindUsed, I want to sell my ${category}.`);
  const optionClass = "group flex min-w-0 flex-col items-start rounded-[20px] border border-secondary bg-secondary p-3.5 text-left text-secondary-foreground shadow-[0_3px_12px_-6px_hsl(var(--foreground)/0.15)] transition-all duration-200 hover:border-secondary/80 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none sm:p-5";

  return <section aria-labelledby="selling-method-heading" className="mx-auto max-w-2xl space-y-3 sm:space-y-4">
    <div className="pb-1 text-center">
      <h2 id="selling-method-heading" className="text-lg font-semibold tracking-tight sm:text-xl">How would you like to sell?</h2>
    </div>

    <a href={url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-[22px] bg-secondary p-4 text-secondary-foreground shadow-[0_8px_24px_-10px_hsl(var(--secondary)/0.45)] transition-all duration-200 hover:shadow-[0_12px_28px_-10px_hsl(var(--secondary)/0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 motion-reduce:transition-none dark:bg-secondary dark:text-secondary-foreground sm:p-5">
      <div className="flex items-center gap-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15"><img src="/assets/whatsapp.svg" alt="" width={30} height={30} /></span>
        <div className="min-w-0 flex-1">
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold leading-3 tracking-wide"><Check aria-hidden="true" className="h-3 w-3" />Recommended</span>
          <h3 className="text-base font-bold leading-6 tracking-tight sm:text-xl">Sell through WhatsApp</h3>
          <p className="mt-0.5 text-xs leading-4 opacity-85 sm:text-sm">A direct chat. A simpler way to sell.</p>
        </div>
      </div>
      <span className="mt-3.5 flex min-h-10 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-secondary shadow-sm transition-colors group-hover:bg-white/90 dark:text-secondary">Start a conversation</span>
    </a>

    <div className="grid grid-cols-2 gap-3">
      <button type="button" onClick={onEvaluate} className={optionClass}>
        <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-secondary-foreground transition-colors group-hover:bg-white/20"><Laptop aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} /></span>
        <span className="text-sm font-semibold tracking-tight text-secondary-foreground sm:text-base">Select your device</span>
        <span className="mt-1 text-xs leading-4 text-secondary-foreground/75">Browse brands &amp; models</span>
      </button>
      <button type="button" onClick={onForm} className={optionClass}>
        <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-secondary-foreground transition-colors group-hover:bg-white/20"><FileText aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} /></span>
        <span className="text-sm font-semibold tracking-tight text-secondary-foreground sm:text-base">Request a callback</span>
        <span className="mt-1 text-xs leading-4 text-secondary-foreground/75">Leave the details to us</span>
      </button>
    </div>
  </section>;
}
