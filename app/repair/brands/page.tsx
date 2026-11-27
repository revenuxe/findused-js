import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: { absolute: "Select Brand for Repair - FindUsed" },
  description: "Choose your laptop brand for repair service.",
  alternates: { canonical: "https://findused.in/repair/brands" },
};

export default function Page() {
  return <PageClient />;
}