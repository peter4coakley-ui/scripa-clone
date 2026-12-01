import type { Listing } from "@/mocks/listings";

/** A display name for a listing, with a sensible fallback when no street address is on file. */
export function listingTitle(listing: Listing): string {
  if (listing.title) return listing.title;
  const type = listing.specs[0];
  return type ? `${type} in ${listing.area}` : `${listing.category} property`;
}

/** Google Maps query for the listing location. */
export function listingMapQuery(listing: Listing): string {
  return listing.mapQuery || listing.area;
}
