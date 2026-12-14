import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/windows")({
  staticData: { sitemap: true },
  head: () => pageHead("Windows in Enfield | Tilt, Sash & Casement | AK Glazing", "Explore tilt and turn, sash and casement windows for homes and projects in Enfield and North London. Contact AK Glazing to discuss your plans.", "/windows", { breadcrumbLabel: "Windows", pageType: "Service", serviceType: "Replacement windows" }),
  component: WindowsPage,
});

function WindowsPage() {
  return <ServicePage slug="windows" />;
}