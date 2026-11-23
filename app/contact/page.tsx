import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Contact Hulumart Bangalore | Laptop Sale & Repair Enquiries" },
  description: "Hulumart is currently offline. Orders, repair bookings, and enquiries are paused. We will be back soon.",
  alternates: { canonical: "https://www.hulumart.com/contact" },
};

export default function Page() {
  return <PageClient />;
}