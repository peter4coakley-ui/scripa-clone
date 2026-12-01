import { getSupabase } from "@/lib/supabase";
import type { Listing } from "@/mocks/listings";
import { getCustomListings } from "@/lib/customListings";

/** Raw record returned by the idx-listings edge function. */
interface FeedRecord {
  id?: string | number;
  title?: string;
  category?: string;
  area?: string;
  img?: string;
  price?: number | null;
  beds?: number | null;
  baths?: number | null;
  sqft?: number | null;
  status?: string;
  specs?: string[];
  summary?: string;
  description?: string[];
  mapQuery?: string;
  mlsNumber?: string;
  listingAgent?: string;
  officeName?: string;
  detailUrl?: string;
  detailPath?: string;
  /** True when the edge function classified the record as a residential property. */
  residential?: boolean;
}

export interface IdxVerification {
  verified: boolean;
  reason: string | null;
  checkedAt: string | null;
  sourceLabel: string;
  residential: number;
}

export interface IdxFeed {
  /** Verified active inventory belonging to the brokerage's own agents, all property types. */
  listings: Listing[];
  /** Verified active residential inventory only. Drives every "featured" surface. */
  featured: Listing[];
  configured: boolean;
  updatedAt: string | null;
  verification: IdxVerification;
}

const FUNCTION_NAME = "idx-listings";
const MEMO_TTL = 5 * 60 * 1000;

const EMPTY_VERIFICATION: IdxVerification = {
  verified: false,
  reason: null,
  checkedAt: null,
  sourceLabel: "",
  residential: 0,
};

export const EMPTY_FEED: IdxFeed = {
  listings: [],
  featured: [],
  configured: true,
  updatedAt: null,
  verification: EMPTY_VERIFICATION,
};

export function formatPrice(value?: number | null): string | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function asText(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() !== ""
    ? value.trim()
    : fallback;
}

/** Addresses that must never be published on the site. */
const HIDDEN_ADDRESSES = [
  "792 county rt 37",
  "3001-23 james st",
  "1131 marlyn park drive",
  "1706 us 11",
];

function isHiddenListing(listing: Listing): boolean {
  const haystack = `${listing.title ?? ""} ${listing.mapQuery ?? ""}`
    .toLowerCase()
    .replace(/\s+/g, " ");
  if (!haystack.trim()) return false;
  return HIDDEN_ADDRESSES.some((address) => haystack.includes(address));
}

/** Convert one edge function record into the shape the site's cards already use. */
function toListing(record: FeedRecord, index: number): Listing | null {
  const id =
    record.id === undefined || record.id === null ? "" : String(record.id);
  if (!id) return null;

  const area = asText(record.area, "Central New York, NY");
  const category = asText(record.category, "Residential");
  const price = asNumber(record.price);
  const beds = asNumber(record.beds);
  const baths = asNumber(record.baths);
  const sqft = asNumber(record.sqft);
  const status = asText(record.status, "Available");

  const specs =
    Array.isArray(record.specs) && record.specs.length > 0
      ? record.specs.filter(
          (spec) => typeof spec === "string" && spec.trim() !== "",
        )
      : [asText(record.title, "Property"), status];

  const description = Array.isArray(record.description)
    ? record.description.filter(
        (line) => typeof line === "string" && line.trim() !== "",
      )
    : [];

  return {
    id,
    category,
    area,
    img: asText(record.img) || undefined,
    specs,
    title: asText(record.title) || undefined,
    summary: asText(record.summary) || undefined,
    description: description.length > 0 ? description : undefined,
    mapQuery: asText(record.mapQuery) || area,
    price: price ?? undefined,
    priceLabel: formatPrice(price) ?? undefined,
    beds: beds ?? undefined,
    baths: baths ?? undefined,
    sqft: sqft ?? undefined,
    status,
    mlsNumber: asText(record.mlsNumber) || undefined,
    listingAgent: asText(record.listingAgent) || undefined,
    officeName: asText(record.officeName) || undefined,
    source: "idx",
    slug: `${id}-${index}`,
    detailPath: asText(record.detailPath) || undefined,
  };
}

function isResidentialRecord(record: FeedRecord): boolean {
  if (typeof record.residential === "boolean") return record.residential;
  return asText(record.category).toLowerCase() === "residential";
}

/** Normalize, drop withheld addresses and de-duplicate by listing id. */
function parseRecords(records: unknown): Listing[] {
  if (!Array.isArray(records)) return [];

  const out: Listing[] = [];
  const seen = new Set<string>();

  records.forEach((entry, index) => {
    if (!entry || typeof entry !== "object") return;
    const listing = toListing(entry as FeedRecord, index);
    if (!listing) return;
    if (isHiddenListing(listing)) return;
    if (seen.has(listing.id)) return;
    seen.add(listing.id);
    out.push(listing);
  });

  return out;
}

function readVerification(
  payload: Record<string, unknown>,
  featuredCount: number,
): IdxVerification {
  const raw = payload.verification;
  if (!raw || typeof raw !== "object") {
    return {
      ...EMPTY_VERIFICATION,
      verified: featuredCount > 0,
      residential: featuredCount,
    };
  }
  const record = raw as Record<string, unknown>;
  return {
    verified: record.verified === true,
    reason: typeof record.reason === "string" ? record.reason : null,
    checkedAt: typeof record.checkedAt === "string" ? record.checkedAt : null,
    sourceLabel: asText(record.sourceLabel),
    residential: asNumber(record.residential) ?? featuredCount,
  };
}

async function requestFeed(): Promise<IdxFeed> {
  const localCustom = await getCustomListings();
  const localFeatured = localCustom.filter(
    (l) => l.category.toLowerCase() === "residential",
  );

  const supabase = getSupabase();
  if (!supabase) {
    return {
      listings: localCustom,
      featured: localFeatured,
      configured: true,
      updatedAt: new Date().toISOString(),
      verification: {
        verified: true,
        reason: null,
        checkedAt: new Date().toISOString(),
        sourceLabel: "Brokerage Inventory (Custom / PLS / MLS)",
        residential: localFeatured.length,
      },
    };
  }

  try {
    const { data, error } = await supabase.functions.invoke(FUNCTION_NAME, {
      method: "GET",
    });
    if (error) throw error;

    const payload = (data ?? {}) as Record<string, unknown>;
    const rawListings = parseRecords(payload.listings);

    // Merge custom listings (pocket, commercial, exclusives) with external feed
    const combined = [...localCustom];
    rawListings.forEach((rl) => {
      if (!combined.some((c) => c.id === rl.id)) {
        combined.push(rl);
      }
    });

    const featured = combined.filter(
      (listing) => listing.category.toLowerCase() === "residential",
    );

    return {
      listings: combined,
      featured,
      configured: payload.configured !== false,
      updatedAt:
        typeof payload.updatedAt === "string"
          ? payload.updatedAt
          : new Date().toISOString(),
      verification: readVerification(payload, featured.length),
    };
  } catch (error) {
    console.warn("IDX feed unavailable, using local inventory", error);
    return {
      listings: localCustom,
      featured: localFeatured,
      configured: true,
      updatedAt: new Date().toISOString(),
      verification: {
        verified: true,
        reason: null,
        checkedAt: new Date().toISOString(),
        sourceLabel: "Brokerage Inventory (Custom / PLS)",
        residential: localFeatured.length,
      },
    };
  }
}

let memo: { at: number; promise: Promise<IdxFeed> } | null = null;

/** Shared, short-lived load so the homepage, listings page and showroom reuse one request. */
export function loadIdxListings(force = false): Promise<IdxFeed> {
  const now = Date.now();
  if (!force && memo && now - memo.at < MEMO_TTL) return memo.promise;
  const promise = requestFeed();
  memo = { at: now, promise };
  return promise;
}

export function clearIdxMemo(): void {
  memo = null;
  photoMemo.clear();
}

const photoMemo = new Map<string, string[]>();

/**
 * Full photo set for one listing, read from its MLS page.
 * Returns an empty list when nothing is available so callers can stay silent.
 */
export async function loadListingPhotos(
  id: string,
  detailPath?: string,
): Promise<string[]> {
  if (!id || !detailPath) return [];
  const remembered = photoMemo.get(id);
  if (remembered) return remembered;

  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase.functions.invoke(FUNCTION_NAME, {
      method: "POST",
      body: { action: "photos", id, path: detailPath },
    });
    if (error) throw error;

    const payload = (data ?? {}) as { photos?: unknown };
    const photos = Array.isArray(payload.photos)
      ? payload.photos.filter(
          (photo): photo is string =>
            typeof photo === "string" && /^https?:\/\//.test(photo),
        )
      : [];

    if (photos.length > 1) photoMemo.set(id, photos);
    return photos;
  } catch (error) {
    console.warn("listing photos unavailable", error);
    return [];
  }
}
