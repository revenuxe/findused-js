"use client";

import BrandLogo from "@/components/BrandLogo";


import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMenu = () => setMobileMenuOpen(false);

  return <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/85">
    <div className="container flex h-16 items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-6 md:h-20 md:px-8">
      <Link href="/" className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background" aria-label="FindUsed home"><BrandLogo priority className="w-28 sm:w-32 md:w-40" /></Link>
      <nav className="hidden items-center gap-1 lg:gap-2 md:flex"><Link href="/" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Home</Link><Link href="/#buy-used" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Buy</Link><Link href="/sell/laptop" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Sell</Link><Link href="/repair" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Repair</Link><Link href="/about" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">About</Link><Link href="/blog" className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Blog</Link></nav>
      <div className="flex items-center gap-2"><Button variant="cta" size="sm" asChild className="hidden rounded-full border-0 px-5 shadow-none hover:shadow-none sm:inline-flex"><Link href="/sell/laptop">Sell Now</Link></Button><button type="button" className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">{mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button></div>
    </div>
    {mobileMenuOpen && <div className="animate-in slide-in-from-top-2 bg-background duration-200 md:hidden"><nav id="mobile-navigation" aria-label="Mobile navigation" className="container flex flex-col gap-1 px-5 pb-5 pt-2"><Link href="/" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Home</Link><Link href="/#buy-used" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Buy</Link><Link href="/sell/laptop" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Sell</Link><Link href="/repair" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Repair</Link><Link href="/about" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">About</Link><Link href="/blog" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Blog</Link><Link href="/contact" onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Contact</Link><div className="px-3 pt-2"><Button variant="cta" className="w-full" asChild><Link href="/sell/laptop" onClick={closeMenu}>Sell Now</Link></Button></div></nav></div>}
  </header>;
};

export default Header;
