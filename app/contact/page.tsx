import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Contact FindUsed Bangalore | Laptop Sale & Repair Enquiries" },
  description: "Contact FindUsed in Bangalore for used laptop sales, doorstep pickup, and device repairs. Call +91 98865 79923 or email findusedstore@gmail.com.",
  alternates: { canonical: "https://findused.in/contact" },
};

export default function Page() {
  return <PageClient />;
}