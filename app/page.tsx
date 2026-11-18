import { businessPostalAddress } from "@/lib/business-address";
import type { Metadata } from "next";
import { HomeClient } from "./home-client";

export const metadata: Metadata = {
  title: { absolute: "Sell Used Laptop Online in Bangalore | Hulumart" },
  description:
    "Sell your used laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after verification. Trusted by 500+ happy customers.",
  keywords: [
    "sell old laptop Bengaluru",
    "sell used laptop online",
    "sell desktop computer",
    "laptop buyback India",
    "instant cash for laptop",
    "sell MacBook Bengaluru",
    "sell gaming laptop",
    "sell Dell laptop",
    "sell HP laptop",
    "sell Lenovo laptop",
    "best price for old laptop",
    "laptop resale value",
    "sell broken laptop",
    "doorstep laptop pickup Bengaluru",
    "instant payment laptop sale",
    "quick cash for electronics Bengaluru",
  ],
  openGraph: {
    title: "Sell Used Laptop Online in Bangalore | Hulumart",
    description:
      "Sell your used laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after verification. Trusted by 500+ happy customers.",
    type: "website",
    url: "https://www.hulumart.com",
    images: [{ url: "/assets/hulumart-logo.png", width: 640, height: 121, alt: "Hulumart" }],
    locale: "en_IN",
    siteName: "Hulumart",
  },
  twitter: {
    card: "summary",
    title: "Sell Used Laptop Online in Bangalore | Hulumart",
    description:
      "Sell your used laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after verification.",
    images: ["/assets/hulumart-logo.png"],
  },
  alternates: {
    canonical: "https://www.hulumart.com",
    languages: {
      "en-IN": "https://www.hulumart.com",
      en: "https://www.hulumart.com",
      "x-default": "https://www.hulumart.com",
    },
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Hulumart",
            url: "https://www.hulumart.com",

          }),
        }}
      />
      <HomeClient />
    </>
  );
}
