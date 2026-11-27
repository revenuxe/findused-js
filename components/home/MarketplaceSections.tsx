"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Check, MapPin, Plus, ShieldCheck, Wrench } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { homeFaqs, sellingSteps, buyingSteps } from "@/lib/home-content";
import { whatsappUrl } from "@/lib/business-contact";

const guides = [
  { category: "Before you buy", title: "A second-hand laptop. A first-rate checklist.", description: "What to check beyond the photos and the price.", href: "/blog/buying-refurbished-laptop-guide" },
  { category: "Before you sell", title: "Your files stay yours. Your laptop moves on.", description: "Backups, account removal, and a better handover.", href: "/blog/prepare-laptop-for-sale" },
  { category: "Know your options", title: "Find the selling route that works for you.", description: "Compare buyback services, dealers, and direct buyers.", href: "/blog/best-place-to-sell-used-laptop-bangalore" },
];

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4";

export default function MarketplaceSections() {
  const [mode, setMode] = useState<"sell" | "buy">("sell");
  const [item, setItem] = useState("");
  const [budget, setBudget] = useState("");

  function enquire(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = `Hi FindUsed, I am looking to buy ${item.trim()} in Bangalore.${budget ? ` My budget is INR ${budget}.` : ""} Can you help me check availability and condition?`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return <>
    <section aria-labelledby="start-selling-heading" className="px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">The FindUsed way</p>
            <h2 id="start-selling-heading" className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">Make space.<br /><span className="text-muted-foreground">Find what&apos;s next.</span></h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">Buy and sell used items in Bangalore, starting with what you have and what you need.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 sm:gap-5">
          <a href="#choose-device" className={`group relative isolate flex min-h-[224px] flex-col overflow-hidden rounded-[28px] bg-secondary p-6 text-secondary-foreground transition-shadow hover:shadow-xl hover:shadow-secondary/10 sm:min-h-[270px] sm:p-8 ${focus}`}>
            <span className="relative z-10 text-xs font-medium uppercase tracking-[0.16em] opacity-65">For the things you&apos;ve outgrown</span>
            <h3 className="relative z-10 mt-4 max-w-[13ch] text-3xl font-semibold leading-[1.1] tracking-tight">Your old favourite.<br />A fresh start.</h3>
            <div aria-hidden="true" className="absolute -bottom-8 -right-6 h-48 w-48 rounded-full border border-white/10 sm:h-64 sm:w-64" />
            <img src="/assets/sell-laptop-cutout.webp" alt="" width={280} height={190} loading="lazy" className="absolute -right-4 bottom-7 h-24 w-40 object-contain opacity-90 transition-transform duration-500 motion-safe:group-hover:-translate-y-2 sm:-right-4 sm:h-40 sm:w-64" />
            <span className="relative z-10 mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white p-1.5 pr-4 text-sm font-semibold text-secondary"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white"><Plus className="h-4 w-4" aria-hidden="true" /></span>Start selling</span>
          </a>
          <a href="#buy-used" className={`group relative flex min-h-[224px] flex-col overflow-hidden rounded-[28px] border border-primary/10 bg-primary/[0.055] p-6 transition-colors hover:bg-primary/[0.085] sm:min-h-[270px] sm:p-8 ${focus}`}>
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">For your next good find</span>
            <h3 className="relative z-10 mt-4 max-w-[14ch] text-3xl font-semibold leading-[1.1] tracking-tight">Pre-owned.<br />Full of possibility.</h3>
            <p className="relative z-10 mt-3 max-w-[25ch] text-sm leading-6 text-muted-foreground">Tell us what you&apos;re looking for. We&apos;ll help you check the details.</p>
            <div aria-hidden="true" className="absolute -right-12 -top-10 h-56 w-56 rounded-full border-[28px] border-primary/[0.045]" />
            <span className="relative z-10 mt-auto flex items-center gap-3 pt-5 text-sm font-semibold text-primary"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white"><Plus className="h-4 w-4" aria-hidden="true" /></span>Tell us what you need</span>
          </a>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Laptop selling is open now. Other selling categories are coming soon. Buying availability is confirmed with our team.</p>
      </div>
    </section>

    <section aria-labelledby="process-heading" className="px-4 py-3 sm:px-8 sm:py-5">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-secondary p-6 text-secondary-foreground sm:p-9 lg:p-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-lg"><p className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">Clear at every step</p><h2 id="process-heading" className="scroll-mt-28 mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">How FindUsed works.</h2><p className="mt-3 text-sm leading-6 text-white/70">Choose your starting point. Know what happens next.</p></div>
          <div className="inline-flex w-fit max-w-full gap-1 rounded-full border border-white/15 bg-white/5 p-1" role="group" aria-label="Choose buying or selling steps">
            {(["sell", "buy"] as const).map(value => <button key={value} type="button" aria-pressed={mode === value} aria-controls={`marketplace-${value}-steps`} onClick={() => setMode(value)} className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${mode === value ? "bg-white text-secondary" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>{value === "sell" ? "I want to sell" : "I want to buy"}</button>)}
          </div>
        </div>
        {(["sell", "buy"] as const).map(value => <ol key={value} id={`marketplace-${value}-steps`} hidden={mode !== value} aria-label={value === "sell" ? "Selling process" : "Buying process"} className={mode === value ? "mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-7" : "hidden"}>
          {(value === "sell" ? sellingSteps : buyingSteps).map(({ title, label, description }, index) => <li key={title} className="border-t border-white/20 pt-5"><div className="flex items-center justify-between gap-3"><span className="font-mono text-xs text-white/50">Step {index + 1}</span></div><h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">{title}</h3><p className="mt-2 text-xs font-medium text-white/55">{label}</p><p className="mt-3 text-sm leading-6 text-white/75">{description}</p></li>)}
        </ol>)}
      </div>
    </section>

    <section id="buy-used" aria-labelledby="buying-heading" className="scroll-mt-24 px-4 py-12 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div className="lg:pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Something good, the second time around</p>
          <h2 id="buying-heading" className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">Buy used items in Bangalore.<br /><span className="text-muted-foreground">With the details that matter.</span></h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">A model, a budget, a particular feature. Start with what matters to you and ask our team about availability.</p>
          <dl className="mt-7 divide-y divide-border/70 border-y border-border/70">
            {[{ title: "The item", text: "Exact model, condition, accessories, and known faults." }, { title: "The agreement", text: "Price, inspection, collection, and any warranty terms offered." }, { title: "Your decision", text: "Check the details before committing to a purchase." }].map(({ title, text }) => <div key={title} className="grid grid-cols-[84px_1fr] gap-3 py-4 sm:grid-cols-[110px_1fr]"><dt className="text-sm font-semibold">{title}</dt><dd className="text-sm leading-6 text-muted-foreground">{text}</dd></div>)}
          </dl>
          <Link href="/laptop" className={`mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-primary/20 bg-card px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 ${focus}`}><Plus className="h-4 w-4" aria-hidden="true" />Sell Laptop</Link>
        </div>
        <div className="rounded-[28px] border border-border/70 bg-card p-6 shadow-[0_18px_50px_-32px_hsl(var(--foreground)/0.25)] sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary"><img src="/assets/whatsapp.svg" alt="" width={16} height={16} className="rounded bg-primary p-0.5" />A real conversation</span>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">What&apos;s your next find?</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Share a little. Let&apos;s see what&apos;s available.</p>
          <form onSubmit={enquire} className="mt-6 space-y-5">
            <div><label htmlFor="buy-item" className="mb-2 block text-sm font-medium">I&apos;m looking for</label><input id="buy-item" name="item" value={item} onChange={event => setItem(event.target.value)} required minLength={2} maxLength={120} placeholder="An item, a model, a must-have feature..." className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15" /></div>
            <div><label htmlFor="buy-budget" className="mb-2 block text-sm font-medium">My budget <span className="font-normal text-muted-foreground">(optional, INR)</span></label><input id="buy-budget" name="budget" type="number" min={1} max={100000000} step={1} inputMode="numeric" value={budget} onChange={event => setBudget(event.target.value)} placeholder="Your comfortable price range" className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15" /></div>
            <button type="submit" className={`inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 ${focus}`}><img src="/assets/whatsapp.svg" width={20} height={20} alt="" />Ask about buying</button>
          </form>
          <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">Opens WhatsApp with your enquiry. Availability is confirmed by our team.</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="local-heading" className="px-4 pb-12 sm:px-8 sm:pb-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] border border-primary/10 bg-primary/[0.035] md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative isolate flex min-h-[200px] flex-col justify-between overflow-hidden bg-primary p-6 text-white sm:p-8"><div aria-hidden="true" className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full border-[45px] border-white/[0.07]" /><MapPin className="relative h-7 w-7" strokeWidth={1.5} aria-hidden="true" /><div className="relative mt-8"><p className="text-xs font-medium uppercase tracking-[0.18em] text-white/65">Closer to your next chapter</p><p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bangalore.</p></div></div>
        <div className="p-6 sm:p-8"><h2 id="local-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Local details.<br />Fewer loose ends.</h2><p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">Buying or selling used items in Bangalore starts with a clear conversation. Share your location and agree on viewing, pickup, or handover arrangements before making plans.</p><div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-foreground/80">{["Confirm the condition", "Agree on the price", "Plan the handover"].map(text => <span key={text} className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />{text}</span>)}</div><Link href="/contact" className={`mt-6 inline-flex min-h-11 items-center rounded-full border border-primary/20 bg-card px-5 text-sm font-semibold text-primary hover:bg-primary/5 ${focus}`}>Talk to FindUsed</Link></div>
      </div>
    </section>

    <section aria-labelledby="guides-heading" className="border-y border-border/60 bg-card px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">The FindUsed journal</p><h2 id="guides-heading" className="mt-3 text-3xl font-semibold tracking-tight">A good find starts here.</h2></div><Link href="/blog" className={`inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:bg-accent ${focus}`}>All buying &amp; selling guides</Link></div>
        <div className="mt-6 grid divide-y divide-border/70 md:grid-cols-3 md:gap-8 md:divide-y-0">{guides.map(({ category, title, description, href }) => <Link key={href} href={href} className={`group min-w-0 border-border/70 py-6 md:border-t ${focus}`}><p className="text-xs font-medium text-primary">{category}</p><h3 className="mt-3 max-w-[22ch] text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p><span className="mt-5 inline-block text-sm font-semibold text-primary underline-offset-4 group-hover:underline">Read the guide</span></Link>)}</div>
      </div>
    </section>

    <section aria-labelledby="faq-heading" className="px-4 py-12 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A little clarity</p><h2 id="faq-heading" className="scroll-mt-28 mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Buying. Selling.<br />Good questions.</h2><p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">What to know about used items, available categories, and agreeing on the details.</p><Link href="/contact" className={`mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline ${focus}`}>Ask us something else</Link></div>
        <Accordion type="single" collapsible className="min-w-0">{homeFaqs.map(({ question, answer }, index) => <AccordionItem key={question} value={`home-faq-${index}`} className="border-border/70"><AccordionTrigger className="gap-4 py-5 text-left text-sm font-semibold hover:no-underline hover:text-primary sm:text-base">{question}</AccordionTrigger><AccordionContent className="max-w-2xl pb-5 pr-5 text-sm leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center"><p className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />Keeping your laptop? A repair could be the next step.</p><Link href="/repair" className={`inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline ${focus}`}>Explore laptop repairs</Link></div>
    </section>
  </>;
}
