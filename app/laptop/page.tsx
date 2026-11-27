import type { Metadata } from "next";
import { LaptopHome } from "@/components/LaptopHome";

export const metadata: Metadata = {
  title: { absolute: "Sell Used Laptop Online in Bangalore | FindUsed" },
  description: "Sell your used laptop in Bangalore. Browse brands and models, request an assessment, and discuss doorstep pickup with FindUsed.",
  alternates: { canonical: "https://findused.in/laptop" },
  openGraph: { title: "Sell Used Laptop Online in Bangalore | FindUsed", description: "Find your laptop, share its condition, and arrange your next step with FindUsed.", url: "https://findused.in/laptop", type: "website", images: ["/assets/findused-logo.webp"] },
};

export default function LaptopPage() { return <LaptopHome />; }
