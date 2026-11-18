import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/acer-laptop");

export default function Page() {
  return <PageClient />;
}
