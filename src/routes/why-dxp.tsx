import { createFileRoute } from "@tanstack/react-router";
import { WhyPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/why-dxp")({
  head: () =>
    pageHead(
      "Why choose DXP",
      "Nationwide insurance expertise, multilingual support and tailored coverage from DXP Services Inc.",
    ),
  component: WhyPage,
});
