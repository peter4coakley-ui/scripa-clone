import { LISTINGS, type Listing } from "@/mocks/listings";
import { getSupabase } from "@/lib/supabase";

const STORAGE_KEY = "scripa_custom_listings_v1";

/**
 * Cloud-backed listings store.
 *
 * The admin Listings & Inventory Manager reads and writes the public.listings
 * table through the Cloud client. localStorage is kept as an offline cache and
 * fallback so the site still renders when Cloud is unavailable.
 *
 * Two-way sync:
 *  - Admin edits flow INTO Cloud (upsert / delete).
 *  - The public site reads FROM Cloud (getListings) so every page stays live
 *    without code changes.
 */

interface ListingRow {
  id: string;
  category: string;
  area: string;
  img: string | null;
  title: string | null;
  summary: string | null;
  description: unknown;
  specs: unknown;
  map_query: string | null;
  price: number | null;
  price_label: string | null;
  beds: number | null;
  baths: number | null;
  sqft: number | null;
  status: string | null;
  mls_number: string | null;
  listing_agent: string | null;
  office_name: string | null;
  source: string | null;
  slug: string | null;
  detail_path: string | null;
  coming_soon: boolean | null;
}

function rowToListing(row: ListingRow): Listing {
  const description = Array.isArray(row.description)
    ? (row.description as unknown[]).filter(
        (v): v is string => typeof v === "string" && v.trim() !== "",
      )
    : [];
  const specs = Array.isArray(row.specs)
    ? (row.specs as unknown[]).filter(
        (v): v is string => typeof v === "string" && v.trim() !== "",
      )
    : [];
  return {
    id: row.id,
    category: row.category ?? "Commercial",
    area: row.area ?? "Central New York, NY",
    img: row.img ?? undefined,
    title: row.title ?? undefined,
    summary: row.summary ?? undefined,
    description: description.length > 0 ? description : undefined,
    specs: specs.length > 0 ? specs : ["Available"],
    mapQuery: row.map_query ?? row.area ?? "Central New York, NY",
    price: row.price ?? undefined,
    priceLabel: row.price_label ?? undefined,
    beds: row.beds ?? undefined,
    baths: row.baths ?? undefined,
    sqft: row.sqft ?? undefined,
    status: row.status ?? "Available",
    mlsNumber: row.mls_number ?? undefined,
    listingAgent: row.listing_agent ?? undefined,
    officeName: row.office_name ?? undefined,
    source: (row.source as Listing["source"]) ?? "manual",
    slug: row.slug ?? undefined,
    detailPath: row.detail_path ?? undefined,
    comingSoon: row.coming_soon ?? undefined,
  };
}

function listingToRow(listing: Listing): Record<string, unknown> {
  return {
    id: listing.id,
    category: listing.category ?? "Commercial",
    area: listing.area ?? "Central New York, NY",
    img: listing.img ?? null,
    title: listing.title ?? null,
    summary: listing.summary ?? null,
    description: JSON.stringify(listing.description ?? []),
    specs: JSON.stringify(listing.specs ?? []),
    map_query: listing.mapQuery ?? listing.area ?? null,
    price: listing.price ?? null,
    price_label: listing.priceLabel ?? null,
    beds: listing.beds ?? null,
    baths: listing.baths ?? null,
    sqft: listing.sqft ?? null,
    status: listing.status ?? "Available",
    mls_number: listing.mlsNumber ?? null,
    listing_agent: listing.listingAgent ?? null,
    office_name: listing.officeName ?? null,
    source: listing.source ?? "manual",
    slug: listing.slug ?? null,
    detail_path: listing.detailPath ?? null,
    coming_soon: listing.comingSoon ?? false,
    updated_at: new Date().toISOString(),
  };
}

function readLocalCache(): Listing[] {
  if (typeof window === "undefined") return LISTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return LISTINGS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : LISTINGS;
  } catch {
    return LISTINGS;
  }
}

function writeLocalCache(listings: Listing[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch {
    /* ignore quota / private mode */
  }
}

function broadcastUpdate(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("scripa_listings_updated"));
  }
}

/** Backfill Cloud from the default mock set if the table is empty. */
async function seedCloudIfEmpty(): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;
  try {
    const { count, error } = await supabase
      .from("listings")
      .select("id", { count: "exact", head: true });
    if (error) return;
    if (count === 0) {
      const rows = LISTINGS.map((listing) => {
        const row = listingToRow(listing);
        row.source = "manual";
        return row;
      });
      await supabase.from("listings").upsert(rows);
    }
  } catch {
    /* seeding is best-effort */
  }
}

/**
 * Load all listings from Cloud, falling back to the localStorage cache / mock
 * defaults when Cloud is unavailable. Also backfills Cloud on first run.
 */
export async function getCustomListings(): Promise<Listing[]> {
  const supabase = getSupabase();
  if (!supabase) return readLocalCache();

  try {
    await seedCloudIfEmpty();
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) {
      const local = readLocalCache();
      return local;
    }
    const listings = (data as ListingRow[]).map(rowToListing);
    writeLocalCache(listings);
    return listings;
  } catch (error) {
    console.warn("Cloud listings unavailable, using local cache", error);
    return readLocalCache();
  }
}

/** Synchronous local-cache snapshot — use only for SSR/fallback. */
export function getCustomListingsSync(): Listing[] {
  return readLocalCache();
}

/** Insert or update a listing in Cloud and refresh the local cache. */
export async function upsertListing(listing: Listing): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    const current = readLocalCache();
    const index = current.findIndex((l) => l.id === listing.id);
    if (index >= 0) current[index] = listing;
    else current.unshift(listing);
    writeLocalCache(current);
    broadcastUpdate();
    return;
  }
  try {
    const row = listingToRow(listing);
    const { error } = await supabase.from("listings").upsert(row);
    if (error) throw error;
  } catch (error) {
    console.warn("Cloud upsert failed, updating local cache only", error);
  }
  // Refresh cache + notify so the UI stays in sync.
  await getCustomListings();
  broadcastUpdate();
}

/** Delete a listing from Cloud (and the local cache). */
export async function deleteListing(id: string): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    const updated = readLocalCache().filter((l) => l.id !== id);
    writeLocalCache(updated);
    broadcastUpdate();
    return;
  }
  try {
    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (error) throw error;
  } catch (error) {
    console.warn("Cloud delete failed, updating local cache only", error);
  }
  const updated = readLocalCache().filter((l) => l.id !== id);
  writeLocalCache(updated);
  broadcastUpdate();
}

/** Replace the whole listings set (bulk import). */
export async function saveCustomListings(listings: Listing[]): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    writeLocalCache(listings);
    broadcastUpdate();
    return;
  }
  try {
    const rows = listings.map((l) => listingToRow(l));
    // Wipe + repopulate is the simplest correct bulk replace.
    await supabase.from("listings").delete().neq("id", "__never__");
    await supabase.from("listings").upsert(rows);
  } catch (error) {
    console.warn("Cloud bulk save failed, updating local cache only", error);
  }
  writeLocalCache(listings);
  broadcastUpdate();
}

/** Reset Cloud + local cache back to the default mock listings. */
export async function resetCustomListings(): Promise<Listing[]> {
  await saveCustomListings(LISTINGS);
  return LISTINGS;
}
