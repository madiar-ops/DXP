import { createFileRoute } from "@tanstack/react-router";
import { InquiryPage } from "@/components/dxp/inquiry-form";
import { pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact DXP",
      "Contact the multilingual insurance team at DXP Services Inc. about personal and business coverage.",
    ),
  component: ContactPage,
});
function ContactPage() {
  return <InquiryPage kind="contact" />;
}
