import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: { absolute: "Book Repair Service - FindUsed" },
  description: "Fill in details to book a repair service for your laptop.",
  alternates: { canonical: "https://findused.in/repair/form" },
};

export default function Page() {
  return <PageClient />;
}