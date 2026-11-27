import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Script from "next/script";
import { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import MobileBottomNav from "@/components/MobileBottomNav";
import { businessContact } from "@/lib/business-contact";
import { businessPostalAddress } from "@/lib/business-address";

const inter = Inter({ subsets: ["latin"] });
const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const analyticsEnabled = Boolean(analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) && analyticsId !== "G-XXXXXXXXXX");

export const metadata: Metadata = {
  metadataBase: new URL("https://findused.in"),
  title: {
    default: "Buy & Sell Used Items in Bangalore | FindUsed",
    template: "%s | FindUsed",
  },
  description:
    "Buy and sell used items in Bangalore with FindUsed. Explore available categories, ask about pre-owned items, and discuss condition, price, and handover.",
  keywords: [
    "sell laptop bangalore",
    "sell desktop",
    "used laptops",
    "refurbished laptops",
    "pre-owned tech",
    "instant quote",
    "doorstep pickup",
    "laptop buyback",
  ],
  authors: [{ name: "FindUsed" }],
  openGraph: {
    type: "website",
    url: "https://findused.in/",
    title: "Buy & Sell Used Items in Bangalore | FindUsed",
    description:
      "Buy and sell used items in Bangalore with FindUsed. Explore categories and speak with our team about availability, condition, price, and handover.",
    siteName: "FindUsed",
    locale: "en_IN",
    images: [{ url: "/assets/findused-logo.webp", width: 1148, height: 344, alt: "FindUsed — Buy it. Sell it. Repeat it." }],
  },
  twitter: {
    card: "summary",
    title: "Buy & Sell Used Items in Bangalore | FindUsed",
    description:
      "Sell used laptop & desktop in Bangalore at the best price. Instant quote, same-day pickup, quick cash, and 500+ happy customers.",
    images: ["/assets/findused-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: { url: "/favicon.ico?v=db51881b0d", type: "image/x-icon" },
    shortcut: "/favicon.ico?v=db51881b0d",
    apple: "/assets/findused-logo.webp",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", "@id": "https://findused.in/#organization", name: "FindUsed", url: "https://findused.in", logo: "https://findused.in/assets/findused-logo.webp", email: businessContact.email, telephone: businessContact.phone, address: businessPostalAddress, contactPoint: { "@type": "ContactPoint", telephone: businessContact.phone, email: businessContact.email, contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Hindi"] } }) }} />
        {/* Enable only when a real measurement ID is configured. */}
        {analyticsEnabled && <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${analyticsId}');
          `}
        </Script>
        </>}
      </head>
      <body className={inter.className}>
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <Providers>{children}<MobileBottomNav /></Providers>
      </body>
    </html>
  );
}
