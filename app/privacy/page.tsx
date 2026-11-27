import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy - FindUsed" },
  description: "Read FindUsed's privacy policy. We protect your personal data and information.",
  alternates: { canonical: "https://findused.in/privacy" },
};

export default function Page() {
  return <PageClient />;
}