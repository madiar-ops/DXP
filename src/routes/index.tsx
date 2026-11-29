import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/dxp/sections";
import { pageHead, images } from "@/lib/dxp-content";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Building trust in an uncertain world",
      "DXP Services Inc. provides trucking, business and personal insurance across all 50 states. Request tailored coverage from a multilingual licensed brokerage.",
      images.highway,
    ),
  component: HomePage,
});
