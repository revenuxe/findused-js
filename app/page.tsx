import type { Metadata } from "next";
import { HomeClient } from "./home-client";

export const metadata: Metadata = {
  title: { absolute: "Sell Used Laptop Online in Bangalore | FindUsed" },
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
    title: "Sell Used Laptop Online in Bangalore | FindUsed",
    description:
      "Sell your used laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after verification. Trusted by 500+ happy customers.",
    type: "website",
    url: "https://findused.in",
    images: [{ url: "/assets/findused-logo.webp", width: 1148, height: 344, alt: "FindUsed" }],
    locale: "en_IN",
    siteName: "FindUsed",
  },
  twitter: {
    card: "summary",
    title: "Sell Used Laptop Online in Bangalore | FindUsed",
    description:
      "Sell your used laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after verification.",
    images: ["/assets/findused-logo.webp"],
  },
  alternates: {
    canonical: "https://findused.in",
    languages: {
      "en-IN": "https://findused.in",
      en: "https://findused.in",
      "x-default": "https://findused.in",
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
            name: "FindUsed",
            url: "https://findused.in",

          }),
        }}
      />
      <HomeClient />
    </>
  );
}
