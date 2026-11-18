import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/macbook-pro");

export default function Page() {
  return <PageClient />;
}
