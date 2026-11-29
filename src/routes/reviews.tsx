import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Customer reviews",
      "A dedicated space for verified DXP Services Inc. customer experiences and feedback.",
    ),
  component: ReviewsPage,
});
