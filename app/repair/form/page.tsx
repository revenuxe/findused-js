import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: "Book Repair Service - Hulumart",
  description: "Fill in details to book a repair service for your laptop.",
  alternates: { canonical: "https://www.hulumart.com/repair/form" },
};

export default function Page() {
  return <PageClient />;
}