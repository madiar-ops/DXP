import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/dxp/pages";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy and your information",
      "Learn how DXP Services Inc. uses information submitted through quote and contact forms.",
    ),
  component: PrivacyPage,
});
