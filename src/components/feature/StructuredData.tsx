import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { buildStructuredData } from "@/lib/siteSchema";

const SCRIPT_ID = "scripa-structured-data";

/**
 * Injects exactly one Schema.org script for the current route and removes it
 * before the next route is described. Rendering nothing keeps the UI untouched.
 */
export default function StructuredData() {
  const { pathname } = useLocation();

  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) existing.remove();

    const graph = buildStructuredData(pathname);
    if (!graph) return undefined;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = SCRIPT_ID;
    script.text = JSON.stringify(graph);
    document.head.appendChild(script);

    return () => {
      const current = document.getElementById(SCRIPT_ID);
      if (current) current.remove();
    };
  }, [pathname]);

  return null;
}