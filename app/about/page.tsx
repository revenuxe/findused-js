import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "About FindUsed | Used Computer Buyers in Bangalore" },
  description: "Learn about FindUsed's mission to make selling used laptops and desktops easy, fast, and transparent. Trusted by 500+ happy customers.",
  alternates: { canonical: "https://findused.in/about" },
};

export default function Page() {
  return <PageClient />;
}