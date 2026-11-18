import { PageClient } from "./page-client";
import { landingMetadata } from "@/lib/landing-seo";

export const metadata = landingMetadata("bangalore");

export default function Page() {
  return <PageClient />;
}
