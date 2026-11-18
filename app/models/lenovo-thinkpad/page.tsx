import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("models/lenovo-thinkpad");

export default function Page() {
  return <PageClient />;
}
