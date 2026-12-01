import type { Listing } from "@/mocks/listings";

export type SearchCategory = "all" | "residential" | "commercial";
export type SearchSort = "relevance" | "price-asc" | "price-desc";

export interface PropertySearchState {
  /** Free text: city, ZIP code, street address or MLS number. */
  q: string;
  city: string;
  category: SearchCategory;
  minPrice: string;
  maxPrice: string;
  beds: string;
  baths: string;
  sort: SearchSort;
}

export const DEFAULT_SEARCH_STATE: PropertySearchState = {
  q: "",
  city: "all",
  category: "all",
  minPrice: "",
  maxPrice: "",
  beds: "any",
  baths: "any",
  sort: "relevance",
};

export const PRICE_OPTIONS: { label: string; value: string }[] = [
  { label: "No min", value: "" },
  { label: "$150,000", value: "150000" },
  { label: "$250,000", value: "250000" },
  { label: "$400,000", value: "400000" },
  { label: "$600,000", value: "600000" },
  { label: "$1,000,000", value: "1000000" },
  { label: "$2,000,000", value: "2000000" },
];

export const MAX_PRICE_OPTIONS: { label: string; value: string }[] = [
  { label: "No max", value: "" },
  { label: "$250,000", value: "250000" },
  { label: "$400,000", value: "400000" },
  { label: "$600,000", value: "600000" },
  { label: "$1,000,000", value: "1000000" },
  { label: "$2,000,000", value: "2000000" },
  { label: "$5,000,000", value: "5000000" },
];

export const BED_OPTIONS = ["1", "2", "3", "4", "5"];
export const BATH_OPTIONS = ["1", "2", "3", "4"];

const readValue = (
  params: URLSearchParams,
  key: string,
  fallback: string,
): string => {
  const raw = params.get(key);
  return raw && raw.trim() !== "" ? raw.trim() : fallback;
};

/** Read the native search state out of the URL so refresh and sharing keep results. */
export function parseSearchState(params: URLSearchParams): PropertySearchState {
  const category = readValue(params, "category", "all");
  const sort = readValue(params, "sort", "relevance");

  return {
    q: readValue(params, "q", ""),
    city: readValue(params, "city", "all"),
    category:
      category === "residential" || category === "commercial"
        ? (category as SearchCategory)
        : "all",
    minPrice: readValue(params, "minPrice", ""),
    maxPrice: readValue(params, "maxPrice", ""),
    beds: readValue(params, "beds", "any"),
    baths: readValue(params, "baths", "any"),
    sort:
      sort === "price-asc" || sort === "price-desc"
        ? (sort as SearchSort)
        : "relevance",
  };
}

/** Write the search state back into the URL, dropping anything at its default value. */
export function applySearchToParams(
  params: URLSearchParams,
  state: PropertySearchState,
): URLSearchParams {
  const next = new URLSearchParams(params);
  const set = (key: string, value: string, fallback: string) => {
    if (value !== "" && value !== fallback) next.set(key, value);
    else next.delete(key);
  };

  set("q", state.q.trim(), "");
  set("city", state.city, "all");
  set("category", state.category, "all");
  set("minPrice", state.minPrice, "");
  set("maxPrice", state.maxPrice, "");
  set("beds", state.beds, "any");
  set("baths", state.baths, "any");
  set("sort", state.sort, "relevance");
  next.delete("page");

  return next;
}

export function isSearchActive(state: PropertySearchState): boolean {
  return (
    state.q.trim() !== "" ||
    state.city !== "all" ||
    state.category !== "all" ||
    state.minPrice !== "" ||
    state.maxPrice !== "" ||
    state.beds !== "any" ||
    state.baths !== "any" ||
    state.sort !== "relevance"
  );
}

const normalizeText = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** The city segment of a feed area string such as "Brewerton, NY 13029". */
export function cityOf(listing: Listing): string {
  const area = listing.area ?? "";
  return area.split(",")[0]?.trim() ?? "";
}

function searchHaystack(listing: Listing): string {
  return normalizeText(
    [
      listing.title ?? "",
      listing.area ?? "",
      listing.mapQuery ?? "",
      listing.mlsNumber ?? "",
      listing.id ?? "",
      listing.category ?? "",
    ]
      .filter(Boolean)
      .join(" "),
  );
}

/**
 * Every meaningful word of the query must appear somewhere in the listing's
 * address, area, map query or MLS number. "Brewerton 13029" and "MLS 1234567"
 * both resolve without any special-casing.
 */
export function matchesQuery(listing: Listing, query: string): boolean {
  const tokens = normalizeText(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return true;

  const haystack = searchHaystack(listing);
  return tokens.every((token) => haystack.includes(token));
}

const toNumber = (value: string): number | null => {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

/** Filter and sort the complete listing set the site is allowed to publish. */
export function filterListings(
  listings: Listing[],
  state: PropertySearchState,
): Listing[] {
  const minPrice = toNumber(state.minPrice);
  const maxPrice = toNumber(state.maxPrice);
  const minBeds = toNumber(state.beds);
  const minBaths = toNumber(state.baths);
  const cityKey = normalizeText(state.city);

  const filtered = listings.filter((listing) => {
    if (!matchesQuery(listing, state.q)) return false;

    if (state.city !== "all" && normalizeText(cityOf(listing)) !== cityKey)
      return false;

    if (
      state.category !== "all" &&
      (listing.category ?? "").toLowerCase() !== state.category
    ) {
      return false;
    }

    const price = listing.price ?? 0;
    if (minPrice !== null && price < minPrice) return false;
    if (maxPrice !== null && (price === 0 || price > maxPrice)) return false;

    if (minBeds !== null && (listing.beds ?? 0) < minBeds) return false;
    if (minBaths !== null && (listing.baths ?? 0) < minBaths) return false;

    return true;
  });

  if (state.sort === "relevance") return filtered;

  const direction = state.sort === "price-asc" ? 1 : -1;

  return [...filtered].sort((a, b) => {
    const priceA = a.price ?? Number.MAX_SAFE_INTEGER;
    const priceB = b.price ?? Number.MAX_SAFE_INTEGER;
    if (priceA === priceB) return 0;
    if (priceA === Number.MAX_SAFE_INTEGER) return 1;
    if (priceB === Number.MAX_SAFE_INTEGER) return -1;
    return priceA < priceB ? -direction : direction;
  });
}

/** City choices built from the live feed, so the filter never offers an empty option. */
export function deriveCities(listings: Listing[]): string[] {
  const cities = new Set<string>();
  listings.forEach((listing) => {
    const city = cityOf(listing);
    if (city) cities.add(city);
  });
  return [...cities].sort((a, b) => a.localeCompare(b));
}
