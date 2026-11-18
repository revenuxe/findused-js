import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/macbook-air");

export default function Page() {
  return <PageClient />;
}
