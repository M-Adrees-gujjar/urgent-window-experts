import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/doors")({
  staticData: { sitemap: true },
  head: () => pageHead("Front, Patio & Sliding Doors in Enfield | AK Glazing", "Explore front, patio and sliding doors, plus composite door enquiries, for Enfield and North London homes and projects.", "/doors", { breadcrumbLabel: "Doors", pageType: "Service", serviceType: "Front, patio and garden doors" }),
  component: DoorsPage,
});

function DoorsPage() {
  return <ServicePage slug="doors" />;
}