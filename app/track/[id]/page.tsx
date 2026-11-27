import type { Metadata } from "next";
import { TrackClient } from "./track-client";

export const metadata: Metadata = {
  title: { absolute: "Track Your Order - FindUsed" },
  description: "Track the status of your sell order on FindUsed.",
};

export default function TrackPage() {
  return <TrackClient />;
}