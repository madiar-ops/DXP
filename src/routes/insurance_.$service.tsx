import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage } from "@/components/dxp/pages";
import { services, pageHead } from "@/lib/dxp-content";
export const Route = createFileRoute("/insurance_/$service")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.service);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title.en ?? "Insurance service unavailable",
      loaderData?.description.en ?? "Explore insurance solutions from DXP Services Inc.",
      loaderData?.image,
    ),
  component: ServiceRoute,
});
function ServiceRoute() {
  const { service } = Route.useParams();
  return <ServicePage slug={service} />;
}
