import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const IDX_ROOT = "https://api.idxbroker.com";
const CLIENTS = `${IDX_ROOT}/clients`;

/**
 * Feed identity. The v3 key held broad, unowned showcase inventory and is
 * deliberately abandoned: it must never be able to serve as a fallback.
 */
const CACHE_KEY = "idx-listings-feed-v4";
const DIAG_KEY = "idx-listings-feed-v4:diagnostics";
const LEGACY_KEYS = [
  "idx-listings-feed-v3",
  "idx-listings-feed-v3:diagnostics",
  "idx-listings-feed-v2",
  "idx-listings-feed-v2:diagnostics",
];

const CACHE_TTL_MS = 20 * 60 * 1000;
const PAGE_SIZE = 100;
const MAX_PAGES = 12;
const MAX_PHOTOS = 36;
const PHOTO_CACHE_PREFIX = "idx-photos-v1:";
const PHOTO_TTL_MS = 24 * 60 * 60 * 1000;

/**
 * Client level methods that can return property records for this account.
 * Per IDX Broker documentation the API never returns general MLS inventory;
 * the only exception is listings belonging to agents on this account.
 */
const LIST_SOURCES = ["featured", "listings", "supplemental"];

const ACCESS_KEY_NAMES = [
  "IDX_API_KEY",
  "IDX_ACCESS_KEY",
  "IDX_BROKER_API_KEY",
  "IDXBROKER_API_KEY",
];

/** The brokerage whose inventory may be published. Used only alongside a real office ID. */
const BROKERAGE_NAME_RE = /scripa/i;

const COMMERCIAL_TYPE_RE =
  /commercial|business|office|retail|industrial|warehouse|flex|investment|hotel|motel|restaurant|mixed|medical|storefront/;
const RESIDENTIAL_TYPE_RE =
  /residential|single family|single-family|condo|townhouse|town house|multi family|multi-family|duplex|triplex|apartment|manufactured|mobile home|patio home/;
const NON_HOME_TYPE_RE = /land|lot|acreage|farm|ranch|unimproved|pasture|timber/;

const INACTIVE_STATUS_RE =
  /pending|sold|closed|contingent|expired|withdrawn|cancel|off market|off-market|hold|leased|rented|coming soon|under contract|backup|back up/;
const ACTIVE_STATUS_RE = /active|available|new|price change|back on market|active option/;

type Json = Record<string, unknown>;
type Category = "" | "Residential" | "Commercial";

interface NormalizedListing {
  id: string;
  idxId: string;
  title: string;
  category: Category;
  residential: boolean;
  active: boolean;
  featuredFlag: boolean;
  area: string;
  img: string;
  price: number | null;
  beds: number | null;
  baths: number | null;
  sqft: number | null;
  status: string;
  propType: string;
  specs: string[];
  summary: string;
  description: string[];
  mapQuery: string;
  mlsNumber: string;
  listingAgent: string;
  officeName: string;
  detailPath: string;
  agentId: string;
  officeId: string;
  ownership: "" | "agent" | "office";
}

interface ProbeResult {
  method: string;
  status: number | null;
  pages: number;
  records: number;
  verified: number;
  kept: number;
  error?: string;
  note?: string;
}

interface KeyedRecord {
  key: string;
  record: Json;
}

interface PagedResult {
  records: Json[];
  keyed: KeyedRecord[];
  status: number | null;
  pages: number;
  truncated: boolean;
  error?: string;
}

interface Identity {
  agentIds: Set<string>;
  agentNames: string[];
  officeIds: Set<string>;
  officeNames: string[];
  officeRule: string;
  agentStatus: number | null;
  officeStatus: number | null;
  agentError?: string;
  officeError?: string;
}

function sanitizeKey(raw: string): string {
  let value = raw.trim();
  if (
    (value.startsWith("\"") && value.endsWith("\"")) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value.replace(/^accesskey\s*[:=]\s*/i, "").trim();
}

function readAccessKey(): { key: string; name: string | null } {
  for (const name of ACCESS_KEY_NAMES) {
    const value = sanitizeKey(Deno.env.get(name) ?? "");
    if (value) return { key: value, name };
  }
  return { key: "", name: null };
}

function decodeText(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toNumber(value: string): number | null {
  const parsed = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function unwrap(value: unknown): unknown {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    "value" in (value as Json)
  ) {
    return (value as Json).value;
  }
  return value;
}

function pickText(raw: Json, keys: string[]): string {
  for (const key of keys) {
    const value = unwrap(raw[key]);
    if (typeof value === "string" && value.trim() !== "") return decodeText(value);
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

function pickNumber(raw: Json, keys: string[]): number | null {
  for (const key of keys) {
    const value = unwrap(raw[key]);
    if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
    if (typeof value === "string") {
      const parsed = Number(value.replace(/[^0-9.]/g, ""));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  return null;
}

function imageUrl(entry: unknown): string {
  if (typeof entry === "string") {
    return /^https?:\/\//i.test(entry) ? entry : "";
  }
  if (entry && typeof entry === "object" && !Array.isArray(entry)) {
    const record = entry as Json;
    const url = pickText(record, ["url", "URL", "Url", "src", "Src"]);
    return /^https?:\/\//i.test(url) ? url : "";
  }
  return "";
}

function firstImage(raw: Json): string {
  const candidate =
    unwrap(raw.image) ?? unwrap(raw.mediaData) ?? unwrap(raw.images) ?? raw.photo ?? raw.imageUrl;

  if (typeof candidate === "string") {
    return /^https?:\/\//i.test(candidate) ? candidate : "";
  }

  if (Array.isArray(candidate)) {
    for (const entry of candidate) {
      const url = imageUrl(entry);
      if (url) return url;
    }
    return "";
  }

  if (candidate && typeof candidate === "object") {
    const direct = imageUrl(candidate);
    if (direct) return direct;
    for (const entry of Object.values(candidate as Json)) {
      const url = imageUrl(entry);
      if (url) return url;
    }
  }

  return "";
}

/**
 * `featured` calls wrap records in an object that can also carry string meta keys,
 * and agent/office calls may key each record by its own ID. Both shapes are kept.
 */
function extractKeyed(payload: unknown): KeyedRecord[] {
  const isRecord = (entry: unknown): entry is Json =>
    Boolean(entry) && typeof entry === "object" && !Array.isArray(entry);

  if (Array.isArray(payload)) {
    return payload.filter(isRecord).map((record) => ({ key: "", record }));
  }
  if (!isRecord(payload)) return [];

  for (const name of ["data", "listings", "results", "items", "properties", "property"]) {
    const value = payload[name];
    if (Array.isArray(value)) {
      return value.filter(isRecord).map((record) => ({ key: "", record }));
    }
  }

  return Object.entries(payload)
    .filter(([, value]) => isRecord(value))
    .map(([key, value]) => ({ key, record: value as Json }));
}

function classifyType(raw: Json): { category: Category; residential: boolean; propType: string } {
  const propType = pickText(raw, [
    "idxPropType",
    "propTypeName",
    "propType",
    "propertyTypeName",
    "propertyType",
    "type",
  ]);
  const lower = propType.toLowerCase();

  if (!lower) return { category: "", residential: false, propType };
  if (NON_HOME_TYPE_RE.test(lower)) return { category: "", residential: false, propType };
  if (COMMERCIAL_TYPE_RE.test(lower)) {
    return { category: "Commercial", residential: false, propType };
  }
  if (RESIDENTIAL_TYPE_RE.test(lower)) {
    return { category: "Residential", residential: true, propType };
  }
  return { category: "", residential: false, propType };
}

function readStatus(raw: Json): string {
  return pickText(raw, ["idxStatus", "propStatus", "status", "listingStatus", "availability"]);
}

function isActiveStatus(status: string): boolean {
  const lower = status.toLowerCase();
  if (!lower) return false;
  if (INACTIVE_STATUS_RE.test(lower)) return false;
  return ACTIVE_STATUS_RE.test(lower);
}

/** Only a listing page on an IDX broker host is accepted, never an arbitrary URL. */
function safeDetailPath(raw: string): string {
  const value = raw.trim().split("?")[0];
  if (!value.startsWith("/idx/details/listing/")) return "";
  if (value.includes("..") || /\s/.test(value)) return "";
  if (!/^\/idx\/details\/listing\/[A-Za-z0-9]+\/[A-Za-z0-9-]+/.test(value)) return "";
  return value;
}

function detailPathFrom(raw: Json): string {
  const full = pickText(raw, ["fullDetailsURL", "fullDetailsUrl", "detailsURL"]);
  if (!full) return "";
  if (!full.startsWith("/")) {
    const path = full.replace(/^https?:\/\/[^/]+/i, "");
    return safeDetailPath(path);
  }
  return safeDetailPath(full);
}

function normalize(raw: Json): NormalizedListing | null {
  const id = pickText(raw, ["listingID", "listingId", "id", "mlsId", "mlsNumber"]);
  if (!id) return null;

  const idxId = pickText(raw, ["idxID", "idxId"]);
  const address = pickText(raw, ["address", "fullAddress", "streetAddress"]);
  const city = pickText(raw, ["cityName", "city"]);
  const state = pickText(raw, ["state", "stateAbbr", "stateName"]);
  const zip = pickText(raw, ["zipcode", "zip", "postalCode", "postalcode"]);

  const area = [city, state].filter(Boolean).join(", ") + (zip ? ` ${zip}` : "");
  const cleanArea = area.trim() || "Central New York, NY";

  const { category, residential, propType } = classifyType(raw);
  const statusRaw = readStatus(raw);
  const status = statusRaw || "Unavailable";
  const active = isActiveStatus(statusRaw);
  const featuredFlag = /^(y|yes|1|true)$/i.test(pickText(raw, ["featured"]));

  const price = pickNumber(raw, ["listingPrice", "price", "listPrice", "currentPrice"]);
  const beds = pickNumber(raw, ["bedrooms", "beds", "bedroomCount"]);
  const baths = pickNumber(raw, ["totalBaths", "baths", "bathrooms", "bathroomCount"]);
  const sqft = pickNumber(raw, ["sqFt", "sqft", "squareFeet", "buildingSize"]);

  const specs: string[] = [];
  if (beds) specs.push(`${beds} bed`);
  if (baths) specs.push(`${baths} bath`);
  if (sqft) specs.push(`${new Intl.NumberFormat("en-US").format(sqft)} sq ft`);
  if (propType) specs.push(propType);
  if (specs.length === 0) specs.push(status);

  const remarks = pickText(raw, ["remarksConcat", "remarks", "publicRemarks", "description"]);
  const description = remarks
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4);

  const agentFirst = pickText(raw, ["agentFirstName", "firstName"]);
  const agentLast = pickText(raw, ["agentLastName", "lastName"]);
  const listingAgent =
    pickText(raw, ["listingAgentName", "agentFullName", "agentName"]) ||
    [agentFirst, agentLast].filter(Boolean).join(" ");

  const title = address || `${propType || "Property"} ${id}`;

  return {
    id,
    idxId,
    title,
    category,
    residential,
    active,
    featuredFlag,
    area: cleanArea,
    img: firstImage(raw),
    price,
    beds,
    baths,
    sqft,
    status,
    propType,
    specs,
    summary: description[0] ?? "",
    description,
    mapQuery: [address, city, state, zip].filter(Boolean).join(", ") || cleanArea,
    mlsNumber: pickText(raw, ["mlsNumber", "mlsId", "listingID", "idxID"]),
    listingAgent,
    officeName: pickText(raw, ["officeName", "listingOfficeName", "companyName"]),
    detailPath: detailPathFrom(raw),
    agentId: pickText(raw, ["listingAgentID", "listingAgentId", "agentID", "agentId"]),
    officeId: pickText(raw, ["listingOfficeID", "listingOfficeId", "officeID", "officeId"]),
    ownership: "",
  };
}

class IdxError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function cleanMessage(text: string): string {
  return text
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

interface IdxResponse {
  payload: unknown;
  status: number;
}

async function fetchIdx(base: string, path: string, accessKey: string): Promise<IdxResponse> {
  const response = await fetch(`${base}/${path}`, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      accesskey: accessKey,
      outputtype: "json",
      apiversion: "1.7.0",
      Accept: "application/json",
    },
  });

  const text = await response.text();
  const contentType = response.headers.get("content-type") ?? "";
  const looksJson = /json/i.test(contentType) || /^[[{]/.test(text.trim());

  if (!response.ok) {
    let message = "";
    if (looksJson) {
      try {
        const parsed = JSON.parse(text) as Json;
        message = String(
          parsed?.error ?? parsed?.message ?? parsed?.errors ?? parsed?.status ?? "",
        );
      } catch {
        message = text;
      }
    } else {
      message = text;
    }
    throw new IdxError(response.status, cleanMessage(message) || `HTTP ${response.status}`);
  }

  let payload: unknown = null;
  if (text && text.trim() !== "" && looksJson) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  return { payload, status: response.status };
}

async function fetchPaged(base: string, method: string, accessKey: string): Promise<PagedResult> {
  const keyed: KeyedRecord[] = [];
  const records: Json[] = [];
  let status: number | null = null;
  let pages = 0;

  try {
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const offset = page * PAGE_SIZE;
      const response = await fetchIdx(
        base,
        `${method}?limit=${PAGE_SIZE}&offset=${offset}`,
        accessKey,
      );
      status = response.status;
      pages += 1;

      const batch = extractKeyed(response.payload);
      keyed.push(...batch);
      records.push(...batch.map((entry) => entry.record));
      if (batch.length < PAGE_SIZE) return { records, keyed, status, pages, truncated: false };
    }
    return { records, keyed, status, pages, truncated: true };
  } catch (error) {
    const idxError = error as IdxError;
    return {
      records,
      keyed,
      status: idxError.status ?? status,
      pages,
      truncated: false,
      error: String(idxError.message ?? error).slice(0, 200),
    };
  }
}

async function activeMethods(base: string, accessKey: string): Promise<string[]> {
  try {
    const { payload } = await fetchIdx(base, "listmethods", accessKey);
    const record = payload as Json | null;
    if (!record || typeof record !== "object" || Array.isArray(record)) return [];
    return Object.keys(record).filter((name) => {
      const entry = record[name] as Json | null;
      if (!entry || typeof entry !== "object") return false;
      const supported = entry.supported as Json | undefined;
      const getOk = supported?.GET === true;
      const status = typeof entry.status === "string" ? entry.status : "active";
      return getOk && status === "active";
    });
  } catch {
    return [];
  }
}

/**
 * Agents and offices are the only verifiable ownership evidence this account
 * exposes. IDs are used, never the brokerage name on its own.
 */
async function loadIdentity(accessKey: string): Promise<Identity> {
  const agents = await fetchPaged(CLIENTS, "agents", accessKey);
  const offices = await fetchPaged(CLIENTS, "offices", accessKey);

  const agentIds = new Set<string>();
  const agentNames: string[] = [];
  for (const { key, record } of agents.keyed) {
    const embedded = pickText(record, [
      "listingAgentID",
      "listingAgentId",
      "agentID",
      "agentId",
      "id",
    ]);
    // Some responses key the record by its own ID instead of embedding it.
    const id = embedded || (/^[0-9A-Za-z_-]{3,}$/.test(key) ? key : "");
    if (!id || id === "0") continue;
    agentIds.add(id);
    const first = pickText(record, ["agentFirstName", "firstName"]);
    const last = pickText(record, ["agentLastName", "lastName"]);
    const name =
      pickText(record, ["agentName", "name", "agentFullName"]) ||
      [first, last].filter(Boolean).join(" ");
    if (name) agentNames.push(name);
  }

  const allOffices = new Map<string, string>();
  for (const { key, record } of offices.keyed) {
    const embedded = pickText(record, ["officeID", "officeId", "id"]);
    const id = embedded || (/^[0-9A-Za-z_-]{3,}$/.test(key) ? key : "");
    if (!id || id === "0") continue;
    allOffices.set(id, pickText(record, ["officeName", "companyName", "name"]));
  }

  const officeIds = new Set<string>();
  let officeRule = "none";

  const named = [...allOffices.entries()].filter(([, name]) => BROKERAGE_NAME_RE.test(name));
  if (named.length > 0) {
    named.forEach(([id]) => officeIds.add(id));
    officeRule = "office id matched to brokerage office name";
  } else if (allOffices.size === 1) {
    allOffices.forEach((_, id) => officeIds.add(id));
    officeRule = "sole office on the IDX account";
  } else if (allOffices.size > 1) {
    officeRule = "multiple offices, none matched the brokerage name";
  }

  return {
    agentIds,
    agentNames,
    officeIds,
    officeNames: [...allOffices.values()].filter(Boolean),
    officeRule,
    agentStatus: agents.status,
    officeStatus: offices.status,
    agentError: agents.error,
    officeError: offices.error,
  };
}

function ownershipOf(listing: NormalizedListing, identity: Identity): "" | "agent" | "office" {
  if (listing.agentId && identity.agentIds.has(listing.agentId)) return "agent";
  if (listing.officeId && identity.officeIds.has(listing.officeId)) return "office";
  return "";
}

function parsePhotos(html: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();

  const add = (raw: string) => {
    const url = raw.trim();
    if (!/^https?:\/\//i.test(url)) return;
    if (!/\/Media\/Property\//i.test(url)) return;
    if (seen.has(url)) return;
    seen.add(url);
    out.push(url);
  };

  const lazy = /data-src="([^"]+)"/gi;
  let match: RegExpExecArray | null = lazy.exec(html);
  while (match) {
    add(match[1]);
    match = lazy.exec(html);
  }

  if (out.length === 0) {
    const primary = html.match(
      /id="IDX-primaryPhotoStatic"[\s\S]{0,600}?<img[^>]+src=("|'|)([^"'\s>]+)/i,
    );
    if (primary) add(primary[2]);
  }

  return out.slice(0, MAX_PHOTOS);
}

async function fetchPhotos(detailPath: string): Promise<string[]> {
  try {
    const response = await fetch(`https://scripagroup.idxbroker.com${detailPath}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; ScripaGroupSite/1.0; +https://scripagroup.com)",
        Accept: "text/html, */*",
      },
    });
    if (!response.ok) {
      console.warn("photo fetch failed", response.status);
      return [];
    }
    return parsePhotos(await response.text());
  } catch (error) {
    console.warn("photo fetch error", error);
    return [];
  }
}

function publicRecord(listing: NormalizedListing): Json {
  return {
    id: listing.id,
    title: listing.title,
    category: listing.category || "Residential",
    area: listing.area,
    img: listing.img,
    price: listing.price,
    beds: listing.beds,
    baths: listing.baths,
    sqft: listing.sqft,
    status: listing.status,
    specs: listing.specs,
    summary: listing.summary,
    description: listing.description,
    mapQuery: listing.mapQuery,
    mlsNumber: listing.mlsNumber,
    listingAgent: listing.listingAgent,
    officeName: listing.officeName,
    detailPath: listing.detailPath,
    residential: listing.residential,
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const wantsDebug = url.searchParams.get("debug") === "1";

  const { key: accessKey, name: keyName } = readAccessKey();

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const supabase =
    supabaseUrl && serviceKey
      ? createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } })
      : null;

  // Full photo set for a single listing, read from that listing's own page.
  let photoRequest: { id: string; path: string } | null = null;
  if (req.method === "POST") {
    try {
      const body = (await req.json()) as { action?: string; id?: string; path?: string };
      if (body?.action === "photos" && typeof body.id === "string" && body.id.trim()) {
        photoRequest = {
          id: body.id.trim(),
          path: safeDetailPath(String(body.path ?? "")),
        };
      }
    } catch {
      // Not a JSON request; fall through to the listing feed.
    }
  }

  if (photoRequest) {
    const cacheKey = `${PHOTO_CACHE_PREFIX}${photoRequest.id}`;

    if (supabase) {
      try {
        const { data } = await supabase
          .from("idx_cache")
          .select("payload, fetched_at")
          .eq("cache_key", cacheKey)
          .maybeSingle();
        if (data) {
          const payload = (data.payload ?? {}) as { photos?: string[] };
          const fetchedAt = (data.fetched_at as string | null) ?? null;
          const fresh =
            fetchedAt !== null && Date.now() - new Date(fetchedAt).getTime() < PHOTO_TTL_MS;
          if (fresh && Array.isArray(payload.photos) && payload.photos.length > 1) {
            return jsonResponse({ photos: payload.photos, cached: true });
          }
        }
      } catch (error) {
        console.warn("photo cache read failed", error);
      }
    }

    const photos = photoRequest.path ? await fetchPhotos(photoRequest.path) : [];

    if (photos.length > 1 && supabase) {
      try {
        await supabase.from("idx_cache").upsert(
          {
            cache_key: cacheKey,
            payload: { photos },
            fetched_at: new Date().toISOString(),
          },
          { onConflict: "cache_key" },
        );
      } catch (error) {
        console.warn("photo cache write failed", error);
      }
    }

    return jsonResponse({ photos, cached: false });
  }

  // Cached verified inventory. Legacy broad-inventory keys are never read.
  let cachedListings: NormalizedListing[] = [];
  let cachedFeatured: NormalizedListing[] = [];
  let cachedVerification: Json | null = null;
  let cachedAt: string | null = null;

  if (supabase) {
    try {
      const { data } = await supabase
        .from("idx_cache")
        .select("payload, fetched_at")
        .eq("cache_key", CACHE_KEY)
        .maybeSingle();

      if (data) {
        const payload = (data.payload ?? {}) as {
          listings?: NormalizedListing[];
          featured?: NormalizedListing[];
          verification?: Json;
        };
        if (Array.isArray(payload.listings)) cachedListings = payload.listings;
        if (Array.isArray(payload.featured)) cachedFeatured = payload.featured;
        if (payload.verification && typeof payload.verification === "object") {
          cachedVerification = payload.verification;
        }
        cachedAt = (data.fetched_at as string | null) ?? null;
      }
    } catch (error) {
      console.warn("idx_cache read failed", error);
    }
  }

  const isFresh =
    cachedAt !== null &&
    (cachedListings.length > 0 || cachedVerification !== null) &&
    Date.now() - new Date(cachedAt).getTime() < CACHE_TTL_MS;

  if (isFresh && !wantsDebug) {
    return jsonResponse({
      listings: cachedListings.map(publicRecord),
      featured: cachedFeatured.map(publicRecord),
      configured: true,
      updatedAt: cachedAt,
      source: "cache",
      verification: cachedVerification,
    });
  }

  const clientMethods = accessKey ? await activeMethods(CLIENTS, accessKey) : [];
  const identity: Identity = accessKey
    ? await loadIdentity(accessKey)
    : {
        agentIds: new Set(),
        agentNames: [],
        officeIds: new Set(),
        officeNames: [],
        officeRule: "no access key",
        agentStatus: null,
        officeStatus: null,
      };

  const reports: ProbeResult[] = [];
  const merged = new Map<string, NormalizedListing>();

  if (accessKey) {
    for (const method of LIST_SOURCES) {
      const result = await fetchPaged(CLIENTS, method, accessKey);
      const normalized = result.records
        .map(normalize)
        .filter((item): item is NormalizedListing => item !== null);

      let verifiedCount = 0;
      for (const listing of normalized) {
        const ownership = ownershipOf(listing, identity);
        if (!ownership) continue;
        verifiedCount += 1;

        const key = `${listing.idxId}|${listing.id}`;
        const existing = merged.get(key);
        if (!existing) {
          merged.set(key, { ...listing, ownership });
          continue;
        }
        // Keep one record per MLS listing, preferring the one with ownership and more detail.
        if (!existing.ownership && ownership) {
          merged.set(key, { ...listing, ownership });
        } else if (!existing.img && listing.img) {
          merged.set(key, { ...existing, img: listing.img });
        }
      }

      reports.push({
        method,
        status: result.status,
        pages: result.pages,
        records: result.records.length,
        verified: verifiedCount,
        kept: merged.size,
        error: result.error,
        note: result.truncated ? `stopped at ${MAX_PAGES} pages` : undefined,
      });
    }
  }

  const owned = [...merged.values()];
  const publishable = owned.filter(
    (listing) => listing.active && listing.category !== "",
  );
  const featured = publishable
    .filter((listing) => listing.residential)
    .sort((a, b) => Number(b.featuredFlag) - Number(a.featuredFlag));

  const blockers: string[] = [];
  if (!accessKey) {
    blockers.push(
      "IDX API access key is missing from the edge function secrets (IDX_API_KEY).",
    );
  } else {
    if (identity.agentIds.size === 0) {
      blockers.push(
        "clients/agents returned no listingAgentID values, so no listing can be verified as an agent's own.",
      );
    }
    if (identity.officeIds.size === 0) {
      blockers.push(
        "clients/offices returned no verified brokerage office ID, so office ownership cannot be proven.",
      );
    }
    const emptySources = reports
      .filter((report) => report.records === 0 && !report.error)
      .map((report) => `clients/${report.method} (HTTP ${report.status ?? "n/a"}, 0 records)`);
    if (emptySources.length === reports.length && reports.length > 0) {
      blockers.push(
        `No property records returned by ${emptySources.join(", ")}. HTTP 204 means the endpoint answered with nothing configured.`,
      );
    }
    if (owned.length === 0 && reports.length > 0) {
      blockers.push(
        "No returned listing carried a listingAgentID or listingOfficeID matching this account.",
      );
    }
    if (owned.length > 0 && featured.length === 0) {
      blockers.push(
        "Verified listings were returned, but none were both active and residential.",
      );
    }
  }

  const verification: Json = {
    verified: featured.length > 0,
    checkedAt: new Date().toISOString(),
    sourceLabel:
      "IDX Broker client API: clients/featured, clients/listings, clients/supplemental (paginated)",
    agentCount: identity.agentIds.size,
    officeCount: identity.officeIds.size,
    officeRule: identity.officeRule,
    recordsReceived: reports.reduce((total, report) => total + report.records, 0),
    ownershipVerified: owned.length,
    published: publishable.length,
    residential: featured.length,
    reason:
      featured.length > 0
        ? null
        : !accessKey
          ? "no-api-key"
          : identity.agentIds.size === 0 && identity.officeIds.size === 0
            ? "no-ownership-evidence"
            : "no-verified-inventory",
    blockers,
  };

  if (supabase) {
    try {
      await supabase.from("idx_cache").upsert(
        {
          cache_key: DIAG_KEY,
          payload: {
            keyFound: Boolean(accessKey),
            keyName,
            clientMethods,
            listSources: LIST_SOURCES,
            officeRule: identity.officeRule,
            agentIds: [...identity.agentIds],
            agentNames: identity.agentNames,
            officeIds: [...identity.officeIds],
            officeNames: identity.officeNames,
            agentStatus: identity.agentStatus,
            officeStatus: identity.officeStatus,
            agentError: identity.agentError,
            officeError: identity.officeError,
            reports,
            blockers,
            totalVerified: owned.length,
            published: publishable.length,
            featured: featured.length,
            checkedAt: new Date().toISOString(),
          },
          fetched_at: new Date().toISOString(),
        },
        { onConflict: "cache_key" },
      );
    } catch (error) {
      console.warn("idx diagnostics write failed", error);
    }
  }

  const fetchFailed =
    reports.length > 0 && reports.every((report) => Boolean(report.error) || report.status === null);

  // Persist the verified result, including an empty one, so a failed lookup is not
  // retried on every page view. Legacy broad-inventory keys are always purged.
  if (supabase && !fetchFailed && reports.length > 0) {
    try {
      await supabase.from("idx_cache").upsert(
        {
          cache_key: CACHE_KEY,
          payload: { listings: publishable, featured, verification },
          fetched_at: new Date().toISOString(),
        },
        { onConflict: "cache_key" },
      );
      await supabase.from("idx_cache").delete().in("cache_key", LEGACY_KEYS);
    } catch (error) {
      console.warn("idx_cache write failed", error);
    }
  }

  if (publishable.length === 0 && cachedListings.length > 0) {
    return jsonResponse({
      listings: cachedListings.map(publicRecord),
      featured: cachedFeatured.map(publicRecord),
      configured: true,
      updatedAt: cachedAt,
      source: "stale-cache",
      verification: cachedVerification,
    });
  }

  return jsonResponse({
    listings: publishable.map(publicRecord),
    featured: featured.map(publicRecord),
    configured: Boolean(accessKey),
    updatedAt: new Date().toISOString(),
    source: publishable.length > 0 ? "live" : "empty",
    verification,
    diagnostics: wantsDebug ? { reports, blockers, officeRule: identity.officeRule } : undefined,
  });
});
