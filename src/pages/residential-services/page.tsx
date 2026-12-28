import { useEffect } from "react";
import ServiceDetail from "@/components/feature/ServiceDetail";
import IdxResidentialWidget from "@/pages/listings/components/IdxResidentialWidget";
import { SERVICES } from "@/mocks/services";

const service = SERVICES.find((s) => s.slug === "residential-services")!;

export default function ResidentialServicesPage() {
  useEffect(() => {
    document.title = "Residential Real Estate Services | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <ServiceDetail
      service={service}
      listings={{
        eyebrow: "Live MLS inventory",
        title: "Homes for sale, updated daily.",
        body: "Every active residential listing our MLS serves, searchable right here. Filter by town, price, beds and baths, then call us about the one that fits.",
        content: <IdxResidentialWidget />,
      }}
    />
  );
}