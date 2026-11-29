import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About DXP",
      "Meet DXP Services Inc., a licensed insurance brokerage with 11 professionals, six languages, and service in all 50 states.",
    ),
  component: AboutPage,
});
