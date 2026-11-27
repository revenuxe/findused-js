import type { Metadata } from "next";
import { PageClient } from "../page-client";

export const metadata: Metadata = {
  title: { absolute: "Admin Login | FindUsed" },
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <PageClient />;
}
