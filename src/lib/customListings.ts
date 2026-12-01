import { LISTINGS, type Listing } from "@/mocks/listings";

const STORAGE_KEY = "scripa_custom_listings_v1";

/**
 * Loads custom listings from localStorage.
 * If empty, initializes with the default mock listings.
 */
export function getCustomListings(): Listing[] {
  if (typeof window === "undefined") return LISTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(LISTINGS));
      return LISTINGS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return LISTINGS;
  } catch (e) {
    console.error("Error reading custom listings:", e);
    return LISTINGS;
  }
}

/**
 * Saves all listings to localStorage and dispatches a storage/custom event so other components update immediately.
 */
export function saveCustomListings(listings: Listing[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
    window.dispatchEvent(new Event("scripa_listings_updated"));
  } catch (e) {
    console.error("Error saving custom listings:", e);
  }
}

/**
 * Adds or updates a listing.
 */
export function upsertListing(listing: Listing): void {
  const current = getCustomListings();
  const index = current.findIndex((l) => l.id === listing.id);
  if (index >= 0) {
    current[index] = listing;
  } else {
    current.unshift(listing);
  }
  saveCustomListings(current);
}

/**
 * Deletes a listing by ID.
 */
export function deleteListing(id: string): void {
  const current = getCustomListings();
  const updated = current.filter((l) => l.id !== id);
  saveCustomListings(updated);
}

/**
 * Resets all listings back to the original default mock listings.
 */
export function resetCustomListings(): Listing[] {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(LISTINGS));
    window.dispatchEvent(new Event("scripa_listings_updated"));
  }
  return LISTINGS;
}
