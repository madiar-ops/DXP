import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { insuranceTypes } from "@/lib/inquiry-schema";
import { InquiryPage } from "@/components/dxp/inquiry-form";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/quote")({
  validateSearch: z.object({ type: z.enum(insuranceTypes).optional().catch(undefined) }),
  head: () =>
    pageHead(
      "Get an insurance quote",
      "Request tailored insurance coverage from DXP Services Inc. with our simple multi-step quote form.",
    ),
  component: QuotePage,
});
function QuotePage() {
  const { type } = Route.useSearch();
  return <InquiryPage kind="quote" {...(type ? { initialType: type } : {})} />;
}
