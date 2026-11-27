import type { Metadata } from "next";
import { HomeClient } from "./home-client";
import { homeFaqs } from "@/lib/home-content";

export const metadata: Metadata = {
  title: { absolute: "Buy & Sell Used Items in Bangalore | FindUsed" },
  description:
    "Buy and sell used items in Bangalore with FindUsed. Explore selling categories, ask about pre-owned items, and agree on condition, price, and handover.",
  keywords: ["buy and sell used items Bangalore", "second hand items Bangalore", "buy used items Bangalore", "sell used items Bangalore", "pre-owned items Bangalore", "used electronics Bangalore"],
  openGraph: {
    title: "Buy & Sell Used Items in Bangalore | FindUsed",
    description:
      "Buy and sell used items in Bangalore with FindUsed. Explore selling categories, ask about pre-owned items, and agree on condition, price, and handover.",
    type: "website",
    url: "https://findused.in",
    images: [{ url: "/assets/findused-logo.webp", width: 1148, height: 344, alt: "FindUsed" }],
    locale: "en_IN",
    siteName: "FindUsed",
  },
  twitter: {
    card: "summary",
    title: "Buy & Sell Used Items in Bangalore | FindUsed",
    description:
      "Buy and sell used items in Bangalore. Explore FindUsed categories and contact our team about availability, condition, price, and handover.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }).replace(/</g, "\\u003c") }} />
      <HomeClient />
    </>
  );
}
