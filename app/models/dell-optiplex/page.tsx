import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/dell-optiplex");

export default function Page() {
  return <PageClient />;
}
