import type { Metadata } from "next";
import { PageClient } from "./page-client";

export const metadata: Metadata = {
  title: { absolute: "Admin Login - FindUsed" },
  description: "FindUsed admin login portal.",
  alternates: { canonical: "https://findused.in/admin" },
};

export default function Page() {
  return <PageClient />;
}