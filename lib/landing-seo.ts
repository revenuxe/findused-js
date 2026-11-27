import type { Metadata } from "next";
import { sellingLandings } from "./selling-landings";

// Each guide targets its own device intent; the catalog handles model selection.
export function landingMetadata(route: string): Metadata {
  const data = sellingLandings[route];
  const title = route === "bangalore"
    ? "Laptop & Desktop Buyers in Bangalore | FindUsed"
    : `Sell Used ${data.name} in Bangalore | FindUsed`;
  const description = data.intro;
  const url = `https://findused.in/${route}`;
  const images = [{ url: "/assets/findused-logo.webp", width: 1148, height: 344, alt: "FindUsed" }];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "FindUsed", locale: "en_IN", images },
    twitter: { card: "summary", title, description, images },
  };
}
