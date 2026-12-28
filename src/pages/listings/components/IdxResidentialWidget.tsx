import IdxResidentialShowcase from "@/components/feature/IdxResidentialShowcase";

/**
 * Residential Listings page wrapper.
 *
 * Both this page and the homepage "Property worth looking at" section mount the
 * same shared showcase, so the official IDX Broker widget loads once per tab and
 * simply moves between the two pages as the visitor navigates.
 */
export default function IdxResidentialWidget() {
  return <IdxResidentialShowcase />;
}