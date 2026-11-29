import { createFileRoute } from "@tanstack/react-router";
import { InsurancePage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/insurance")({
  head: () =>
    pageHead(
      "Insurance solutions",
      "Explore trucking, owner operator, business, auto, life, and personal insurance with DXP Services Inc.",
    ),
  component: InsurancePage,
});
