import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("bangalore/hp");

export default function Page() {
  return <PageClient />;
}
