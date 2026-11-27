import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaLanding from "@/components/AreaLanding";
import { serviceAreas } from "@/lib/service-areas";

export const dynamicParams = false;
export function generateStaticParams() { return serviceAreas.map(area => ({ area: area.slug })); }

export function generateMetadata({ params }: { params: { area: string } }): Metadata {
  const area = serviceAreas.find(item => item.slug === params.area);
  if (!area) notFound();
  const title = `Sell Used Laptop in ${area.name}, Bangalore | FindUsed`;
  const url = `https://findused.in/bangalore/areas/${area.slug}`;
  return {
    title: { absolute: title }, description: area.intro,
    alternates: { canonical: url },
    openGraph: { title, description: area.intro, url, type: "website", siteName: "FindUsed", images: [{ url: "/assets/findused-logo.webp", width: 1148, height: 344, alt: "FindUsed" }] },
    twitter: { card: "summary", title, description: area.intro, images: ["/assets/findused-logo.webp"] },
  };
}

export default function Page({ params }: { params: { area: string } }) {
  const area = serviceAreas.find(item => item.slug === params.area);
  if (!area) notFound();
  return <AreaLanding area={area} />;
}
