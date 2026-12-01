import { useEffect } from "react";
import ServiceDetail from "@/components/feature/ServiceDetail";
import { SERVICES } from "@/mocks/services";

const service = SERVICES.find((s) => s.slug === "development-advisory")!;

export default function DevelopmentAdvisoryPage() {
  useEffect(() => {
    document.title = "Development & Advisory | The Scripa Group, Brewerton NY";
  }, []);

  return <ServiceDetail service={service} />;
}
