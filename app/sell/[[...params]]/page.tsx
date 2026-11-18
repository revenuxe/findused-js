import type { Metadata } from "next";
import { resolveCatalogPage } from "@/lib/catalog-server";
import { catalogCopy } from "@/lib/catalog-seo";
import { SellClient } from "./sell-client";

interface Props { params: { params?: string[] } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const segments = params.params || [];
  const data = await resolveCatalogPage(segments.join("/"));
  const { title, description } = catalogCopy(data);
  const url = "https://www.hulumart.com/sell" + (segments.length ? "/" + segments.join("/") : "");
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    ...(data.model ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
    openGraph: { title, description, url, type: "website", siteName: "Hulumart", locale: "en_IN", images: ["/assets/hulumart-logo.png"] },
    twitter: { card: "summary", title, description, images: ["/assets/hulumart-logo.png"] },
  };
}

export default async function SellPage({ params }: Props) {
  const initialData = await resolveCatalogPage((params.params || []).join("/"));
  return <SellClient initialData={initialData} />;
}
