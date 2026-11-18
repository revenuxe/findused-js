import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("gaming/acer-predator");

export default function Page() {
  return <PageClient />;
}
