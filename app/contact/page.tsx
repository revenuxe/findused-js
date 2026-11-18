import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Contact Hulumart Bangalore | Laptop Sale & Repair Enquiries" },
  description: "Contact Hulumart for queries about selling your used laptop or desktop. We're available via email, phone, and WhatsApp.",
  alternates: { canonical: "https://www.hulumart.com/contact" },
};

export default function Page() {
  return <PageClient />;
}