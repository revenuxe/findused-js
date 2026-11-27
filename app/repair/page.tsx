import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Laptop & Desktop Repair in Bangalore | FindUsed" },
  description: "Request laptop or desktop repair in Bangalore. Describe screen, battery, charging, or startup faults and discuss diagnosis, pricing, and service availability.",
  alternates: { canonical: "https://findused.in/repair" },
};

export default function Page() {
  return <PageClient />;
}