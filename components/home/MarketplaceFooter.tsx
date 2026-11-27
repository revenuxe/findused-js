import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { businessContact, whatsappUrl } from "@/lib/business-contact";

const explore = [
  { label: "Buy used items", href: "/#buy-used" },
  { label: "Sell used items", href: "/#choose-device" },
  { label: "How FindUsed works", href: "/#process-heading" },
  { label: "Buying & selling guides", href: "/blog" },
];

const company = [
  { label: "About FindUsed", href: "/about" },
  { label: "Contact our team", href: "/contact" },
  { label: "Common questions", href: "/#faq-heading" },
];

const linkStyle = "inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function MarketplaceFooter() {
  return <footer aria-label="FindUsed marketplace footer" className="border-t border-border/70 bg-card px-5 pb-8 pt-10 sm:px-8 sm:pt-14">
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label="FindUsed home" className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><BrandLogo className="w-36 sm:w-40" /></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">Buy and sell used items in Bangalore. A starting point for your next pre-owned find, and the things you&apos;re ready to pass on.</p>
          <div className="mt-4 space-y-1">
            <a href={`tel:${businessContact.phone}`} className={`${linkStyle} gap-2`}><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />{businessContact.phoneDisplay}</a>
            <a href={`mailto:${businessContact.email}`} className={`${linkStyle} flex gap-2 break-all`}><Mail className="h-4 w-4 shrink-0" aria-hidden="true" />{businessContact.email}</a>
          </div>
          <a href={whatsappUrl("Hi FindUsed, I have a question about buying or selling a used item.")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><img src="/assets/whatsapp.svg" width={18} height={18} alt="" />Talk to FindUsed</a>
        </div>

        <nav aria-label="Explore FindUsed"><h2 className="mb-2 text-sm font-semibold">Explore FindUsed</h2><ul>{explore.map(({ label, href }) => <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>)}</ul></nav>

        <nav aria-label="Marketplace categories"><h2 className="mb-2 text-sm font-semibold">Categories</h2><ul className="text-sm">
          <li><Link href="/laptop" className={linkStyle}>Sell Laptop</Link></li>
          {["Mobile phones", "Watches", "Other devices"].map(label => <li key={label} className="flex min-h-10 flex-wrap items-center gap-x-2 gap-y-1 py-1 text-muted-foreground"><span>{label}</span><span className="rounded-full bg-muted px-2 py-0.5 text-[10px] leading-4">Coming soon</span></li>)}
        </ul></nav>

        <nav aria-label="FindUsed company"><h2 className="mb-2 text-sm font-semibold">FindUsed</h2><ul>{company.map(({ label, href }) => <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>)}</ul><p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Bangalore, India</p></nav>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} FindUsed. All rights reserved.</p>
        <nav aria-label="Legal information" className="flex flex-wrap gap-x-5 gap-y-2"><Link href="/privacy" className="inline-flex min-h-8 items-center hover:text-primary">Privacy policy</Link><Link href="/terms" className="inline-flex min-h-8 items-center hover:text-primary">Terms of service</Link></nav>
      </div>
    </div>
  </footer>;
}
