import { useEffect } from "react";
import ServiceDetail from "@/components/feature/ServiceDetail";
import { SERVICES } from "@/mocks/services";

const service = SERVICES.find((s) => s.slug === "commercial-services")!;

export default function CommercialServicesPage() {
  useEffect(() => {
    document.title =
      "Commercial Real Estate Services | The Scripa Group, Brewerton NY";
  }, []);

  return <ServiceDetail service={service} />;
}
