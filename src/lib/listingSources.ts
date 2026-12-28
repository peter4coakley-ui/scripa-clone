import { LISTINGS, type Listing } from "@/mocks/listings";

const isCommercial = (listing: Listing): boolean =>
  (listing.category ?? "").toLowerCase() === "commercial";

/**
 * Commercial property is represented by our own commercial desk and is curated
 * in the site's own records. It is never taken from the MLS feed.
 */
export const COMMERCIAL_LISTINGS: Listing[] = LISTINGS.filter(isCommercial);

/** Drop any commercial record that may arrive from the MLS feed. */
export function withoutCommercial(listings: Listing[]): Listing[] {
  return listings.filter((listing) => !isCommercial(listing));
}

/**
 * Everything the site publishes for browsing and search:
 * curated commercial property first, then the MLS residential inventory.
 */
export function combineInventory(listings: Listing[]): Listing[] {
  return [...COMMERCIAL_LISTINGS, ...withoutCommercial(listings)];
}