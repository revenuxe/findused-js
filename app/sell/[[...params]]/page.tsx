import type { Metadata } from "next";
import { resolveCatalogPage } from "@/lib/catalog-server";
import { catalogCopy } from "@/lib/catalog-seo";
import { getModelProfile } from "@/lib/model-content";
import { SellClient } from "./sell-client";

interface Props { params: { params?: string[] } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const segments = params.params || [];
  const data = await resolveCatalogPage(segments.join("/"));
  const { title, description } = catalogCopy(data);
  const url = "https://findused.in/sell" + (segments.length ? "/" + segments.join("/") : "");
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    ...(data.model ? { robots: { index: Boolean(getModelProfile(data)), follow: true, googleBot: { index: Boolean(getModelProfile(data)), follow: true } } } : {}),
    openGraph: { title, description, url, type: "website", siteName: "FindUsed", locale: "en_IN", images: ["/assets/findused-logo.webp"] },
    twitter: { card: "summary", title, description, images: ["/assets/findused-logo.webp"] },
  };
}

export default async function SellPage({ params }: Props) {
  const initialData = await resolveCatalogPage((params.params || []).join("/"));
  return <SellClient initialData={initialData} />;
}
