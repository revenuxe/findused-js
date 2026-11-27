import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: { absolute: "Repair Request Submitted - FindUsed" },
  description: "Your repair request has been submitted successfully.",
  alternates: { canonical: "https://findused.in/repair/thank-you" },
};

export default function Page() {
  return <PageClient />;
}