import { createFileRoute } from "@tanstack/react-router";
import { FAQPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Insurance questions answered",
      "Find answers about DXP coverage, nationwide service, quote requests, and insurance languages.",
    ),
  component: FAQPage,
});
