import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "About Hulumart | Used Computer Buyers in Bangalore" },
  description: "Learn about Hulumart's mission to make selling used laptops and desktops easy, fast, and transparent. Trusted by 500+ happy customers.",
  alternates: { canonical: "https://www.hulumart.com/about" },
};

export default function Page() {
  return <PageClient />;
}