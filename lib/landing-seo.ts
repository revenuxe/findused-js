import type { Metadata } from "next";
import { sellingLandings } from "./selling-landings";

// Each guide targets its own device intent; the catalog handles model selection.
export function landingMetadata(route: string): Metadata {
  const data = sellingLandings[route];
  const title = route === "bangalore"
    ? "Laptop & Desktop Buyers in Bangalore | Hulumart"
    : `Sell Used ${data.name} in Bangalore | Hulumart`;
  const description = data.intro;
  const url = `https://www.hulumart.com/${route}`;
  const images = [{ url: "/assets/hulumart-logo.png", width: 640, height: 121, alt: "Hulumart" }];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Hulumart", locale: "en_IN", images },
    twitter: { card: "summary", title, description, images },
  };
}
