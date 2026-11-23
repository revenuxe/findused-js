import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Script from "next/script";
import { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import MobileBottomNav from "@/components/MobileBottomNav";

const inter = Inter({ subsets: ["latin"] });
const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const analyticsEnabled = Boolean(analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) && analyticsId !== "G-XXXXXXXXXX");

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hulumart.com"),
  title: {
    default: "Sell Used Laptop and Desktop in Bangalore | Same-Day Cash – Hulumart",
    template: "%s | Hulumart",
  },
  description:
    "Sell used laptop & desktop in Bangalore at the best price. Instant quote, same-day pickup, quick cash, and 500+ happy customers. Trusted, safe & hassle-free",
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
  authors: [{ name: "Hulumart" }],
  openGraph: {
    type: "website",
    url: "https://www.hulumart.com/",
    title: "Sell Used Laptop and Desktop in Bangalore | Same-Day Cash – Hulumart",
    description:
      "Sell used laptop & desktop in Bangalore at the best price. Instant quote, same-day pickup, quick cash, and 500+ happy customers.",
    siteName: "Hulumart",
    locale: "en_IN",
    images: [{ url: "/assets/hulumart-logo.png", width: 640, height: 121, alt: "Hulumart — Buy it. Sell it. Repeat it." }],
  },
  twitter: {
    card: "summary",
    title: "Sell Used Laptop and Desktop in Bangalore | Same-Day Cash – Hulumart",
    description:
      "Sell used laptop & desktop in Bangalore at the best price. Instant quote, same-day pickup, quick cash, and 500+ happy customers.",
    images: ["/assets/hulumart-logo.png"],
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
    icon: { url: "/favicon.ico?v=hulumart", type: "image/x-icon" },
    apple: "/assets/hulumart-icon.png",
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Hulumart", url: "https://www.hulumart.com", logo: "https://www.hulumart.com/assets/hulumart-logo.png" }) }} />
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
        <Providers><div role="status" className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm text-slate-900">We are currently offline and are not accepting orders or enquiries. We will be back soon.</div>{children}<MobileBottomNav /></Providers>
      </body>
    </html>
  );
}
