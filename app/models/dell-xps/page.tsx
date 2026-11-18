import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/dell-xps");

export default function Page() {
  return <PageClient />;
}
