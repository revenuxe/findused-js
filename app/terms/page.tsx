import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service - FindUsed" },
  description: "Read FindUsed's terms of service for selling used laptops and desktops.",
  alternates: { canonical: "https://findused.in/terms" },
};

export default function Page() {
  return <PageClient />;
}