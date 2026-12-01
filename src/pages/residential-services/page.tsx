import { useEffect } from "react";
import ServiceDetail from "@/components/feature/ServiceDetail";
import { SERVICES } from "@/mocks/services";

const service = SERVICES.find((s) => s.slug === "residential-services")!;

export default function ResidentialServicesPage() {
  useEffect(() => {
    document.title =
      "Residential Real Estate Services | The Scripa Group, Brewerton NY";
  }, []);

  return <ServiceDetail service={service} />;
}
