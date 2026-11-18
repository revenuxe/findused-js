import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("bangalore/dell");

export default function Page() {
  return <PageClient />;
}
