/**
 * Live IDX Broker search for The Scripa Group.
 *
 * The marketing site does not embed the MLS. Every search hands the visitor to
 * the brokerage's own IDX Broker results page on `listings.scripare.com`, which
 * renders the complete, live inventory in a normal full page.
 *
 * Parameter names below are the ones IDX Broker documents for saved links and
 * custom forms ("Search Queries For Custom Forms And Saved Links"):
 *
 *   a_cityName     city name             &a_cityName=Springfield
 *   zipcode[]      ZIP code              &zipcode[]=97401
 *   aw_address[]   wild text address     &aw_address[]=Pearl+St
 *   a_listingID    MLS / listing number  &a_listingID=1234567
 *   bd             minimum bedrooms      &bd=3
 *   tb             minimum total baths    &tb=2
 *   lp / hp        minimum / max price   &lp=250000&hp=400000
 *   srt            sort order            &srt=pra
 *
 * The account, market counties, active status and page size are pinned so a
 * free text search can never widen the results beyond the brokerage's market.
 */

export const IDX_RESULTS_URL = "https://listings.scripare.com/idx/results/listings";

/** Full IDX Broker advanced search form, opened in this tab. */
export const IDX_ADVANCED_SEARCH_URL = "https://listings.scripare.com/idx/search/advanced";

/**
 * Account scope, mirroring the brokerage's own saved search.
 *
 * `pt=all` searches every IDX Broker property type in the account (residential,
 * commercial, land, rental) as opposed to a single MLS property type, so a
 * commercial buyer is not shown only houses.
 */
const ACCOUNT_SCOPE: [string, string][] = [
  ["idxID", "d017"],
  ["ccz", "county"],
  ["pt", "all"],
  ["a_propStatus[]", "Active"],
  ["per", "25"],
  ["county[]", "173"],
  ["county[]", "189"],
  ["county[]", "165"],
  ["county[]", "192"],
  ["county[]", "859"],
];

/** Short example searches shown under the hero search bar. */
export const IDX_SEARCH_SUGGESTIONS = [
  "Brewerton, NY",
  "Syracuse, NY",
  "Clay, NY",
  "13029",
  "3 beds under $400K",
];

/** "400" + "k" to "400000". Returns null when the value is not a price. */
function toAmount(digits: string, suffix?: string): string | null {
  const base = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(base) || base <= 0) return null;

  const unit = suffix?.toLowerCase();
  const multiplier = unit === "m" ? 1_000_000 : unit === "k" ? 1_000 : 1;
  const value = Math.round(base * multiplier);

  return value > 0 ? String(value) : null;
}

/**
 * Turn a free text search into a live IDX results URL.
 *
 * "Brewerton, NY"             -> city search for Brewerton
 * "13029"                     -> ZIP code search
 * "3 beds under $400K"        -> 3+ beds, max $400,000
 * "412 Main St"               -> street address search
 * "MLS 1234567"               -> listing number search
 */
export function buildIdxSearchUrl(rawQuery: string): string {
  const params = new URLSearchParams();
  ACCOUNT_SCOPE.forEach(([key, value]) => params.append(key, value));

  let text = ` ${(rawQuery ?? "").toLowerCase().replace(/\s+/g, " ").trim()} `;

  const setIfAbsent = (key: string, value: string | null) => {
    if (value && !params.has(key)) params.set(key, value);
  };

  /** Match a fragment, then remove it from the working text. */
  const consume = (pattern: RegExp): RegExpMatchArray | null => {
    const match = text.match(pattern);
    if (!match) return null;
    text = ` ${text.replace(match[0], " ")} `;
    return match;
  };

  const beds = consume(/(\d+)\s*-?\s*(?:bedrooms?|beds?|br|bd)\b/);
  setIfAbsent("bd", beds ? beds[1] : null);

  const baths = consume(/(\d+(?:\.\d+)?)\s*-?\s*(?:bathrooms?|baths?|ba)\b/);
  setIfAbsent("tb", baths ? baths[1] : null);

  const range = consume(
    /\$?\s*(\d[\d,.]*)\s*([km])?\s*(?:-|–|to)\s*\$?\s*(\d[\d,.]*)\s*([km])?\b/,
  );

  if (range) {
    setIfAbsent("lp", toAmount(range[1], range[2]));
    setIfAbsent("hp", toAmount(range[3], range[4]));
  } else {
    const max = consume(
      /(?:under|below|less than|up to|max(?:imum)?|no more than)\s*\$?\s*(\d[\d,.]*)\s*([km])?\b/,
    );
    setIfAbsent("hp", max ? toAmount(max[1], max[2]) : null);

    const min = consume(
      /(?:over|above|more than|from|starting at|at least|min(?:imum)?)\s*\$?\s*(\d[\d,.]*)\s*([km])?\b/,
    );
    setIfAbsent("lp", min ? toAmount(min[1], min[2]) : null);
  }

  const listingId = consume(/\b(?:mls|ml)\s*#?\s*(\d{5,10})\b/);
  setIfAbsent("a_listingID", listingId ? listingId[1] : null);

  const zip = consume(/\b(\d{5})\b/);
  setIfAbsent("zipcode[]", zip ? zip[1] : null);

  // Whatever is left is either a street address or a city name.
  const remainder = text
    .replace(/\b(?:new york|ny)\b/g, " ")
    .replace(
      /\b(?:homes?|houses?|properties|property|listings?|real estate|for sale|all|in|near|around|the|area|of|a|an|and)\b/g,
      " ",
    )
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (remainder) {
    // A leftover number means a street address ("412 Main St", "3001 23 James St").
    // Everything else is treated as a city name ("Brewerton", "North Syracuse").
    if (/\d/.test(remainder)) {
      setIfAbsent("aw_address[]", remainder);
    } else {
      setIfAbsent(
        "a_cityName",
        remainder
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" "),
      );
    }
  }

  return `${IDX_RESULTS_URL}?${params.toString()}`;
}

/** Full active inventory across the brokerage's market, used as the fallback. */
export const IDX_MLS_SEARCH_URL = buildIdxSearchUrl("");