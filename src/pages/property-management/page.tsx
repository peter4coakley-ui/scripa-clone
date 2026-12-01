import { useEffect } from "react";
import ServiceDetail from "@/components/feature/ServiceDetail";
import { SERVICES } from "@/mocks/services";

const service = SERVICES.find((s) => s.slug === "property-management")!;

export default function PropertyManagementPage() {
  useEffect(() => {
    document.title = "Property Management | The Scripa Group, Brewerton NY";
  }, []);

  return <ServiceDetail service={service} />;
}
