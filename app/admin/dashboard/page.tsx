import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Admin Dashboard - FindUsed" },
  description: "FindUsed admin dashboard.",
  alternates: { canonical: "https://findused.in/admin/dashboard" },
};

export default function Page() {
  return <PageClient />;
}