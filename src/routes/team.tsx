import { createFileRoute } from "@tanstack/react-router";
import { TeamPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/team")({
  head: () =>
    pageHead(
      "Our multicultural team",
      "Eleven professionals and six languages, united by a commitment to personal insurance service.",
    ),
  component: TeamPage,
});
