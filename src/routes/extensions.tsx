import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/extensions")({
  staticData: { sitemap: true },
  head: () => pageHead("Conservatories & Bi-fold Doors in Enfield | AK Glazing", "Explore conservatories, glazed extensions and bi-fold doors, with 3-panel and 4-panel options for projects in Enfield and North London.", "/extensions", { breadcrumbLabel: "Extensions & conservatories", pageType: "Service", serviceType: "Glazed extensions and conservatories" }),
  component: ExtensionsPage,
});

function ExtensionsPage() {
  return <ServicePage slug="extensions" />;
}