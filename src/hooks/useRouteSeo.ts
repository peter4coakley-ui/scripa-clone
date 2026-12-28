import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyRouteSeo } from "@/lib/seo";

/**
 * Keeps document title, description, keywords, canonical and the social tags in
 * step with the current route. Mounted once in the shared Layout.
 */
export default function useRouteSeo(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    applyRouteSeo(pathname);
  }, [pathname]);
}