/**
 * Single source of truth for route level SEO metadata.
 *
 * The site is a client rendered SPA, so the head is maintained at runtime by one
 * central manager (`applyRouteSeo`), triggered from the shared Layout. Nothing
 * here is injected into a page component, which keeps metadata from leaking
 * between routes.
 */

export type OgType = "website" | "article";

export interface SeoEntry {
  title: string;
  description: string;
  keywords: string;
  image?: string;
  type?: OgType;
  /** Only set for routes that must not be indexed. */
  noindex?: boolean;
}

export const SITE_NAME = "The Scripa Group";
export const SITE_LOCALE = "en_US";

/**
 * Existing absolute asset already used by the project for social previews.
 * Never invent image paths here.
 */
export const DEFAULT_OG_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/8e71027860c665fac44ea5cfd47eb060.jpeg";

/** Existing project favicon, reused as the organisation logo in JSON-LD. */
export const SITE_LOGO =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/07c26b8243d68b8b0b27c3c27922b589.png";

/**
 * The real site origin. Production supplies VITE_SITE_URL; when it is absent
 * (local editor preview) the current window origin is used rather than an
 * invented domain.
 */
export function getSiteOrigin(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  const origin = configured && configured.length > 0 ? configured : window.location.origin;
  return origin.replace(/\/+$/, "");
}

export function toAbsoluteUrl(pathname: string): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean === "/") return `${getSiteOrigin()}/`;
  return `${getSiteOrigin()}${clean.replace(/\/+$/, "")}`;
}

/** Home metadata mirrors the shared fallback document metadata in index.html. */
const HOME_SEO: SeoEntry = {
  title: "The Scripa Group | Commercial & Residential",
  description:
    "The Scripa Group is a commercial and residential real estate brokerage in Brewerton, NY. Sales, leasing, property management, and development advisory across Central New York. Call (315) 452-1200.",
  keywords:
    "Brewerton NY real estate, commercial real estate Syracuse, residential brokerage, property management, development advisory",
};

const LISTING_DETAIL_SEO: SeoEntry = {
  title: "Property Details | The Scripa Group, Brewerton NY",
  description:
    "Photos, specifications and location details for a property represented by The Scripa Group across Brewerton, Cicero and Central New York.",
  keywords:
    "property details Central New York, Brewerton NY listings, Cicero NY homes, commercial property Syracuse",
};

const AGENT_SEO: SeoEntry = {
  title: "Agent Profile | The Scripa Group Team",
  description:
    "Contact details, background and current listings for a member of The Scripa Group team, a commercial and residential brokerage in Brewerton, New York.",
  keywords:
    "Scripa Group agent, Brewerton NY real estate agent, Central New York broker team",
};

const NOT_FOUND_SEO: SeoEntry = {
  title: "Page Not Found | The Scripa Group",
  description:
    "This page is not available. Browse listings, services and guidance from The Scripa Group in Brewerton, New York.",
  keywords: "The Scripa Group, Brewerton NY real estate",
  noindex: true,
};

const ROUTE_SEO: Record<string, SeoEntry> = {
  "/": HOME_SEO,
  "/commercial-services": {
    title: "Commercial Real Estate Services | The Scripa Group, Brewerton NY",
    description:
      "Commercial sales, leasing and investment property across Central New York, handled by a Brewerton based brokerage team. Call (315) 452-1200.",
    keywords:
      "commercial real estate Central New York, commercial brokerage Syracuse NY, commercial leasing Brewerton",
  },
  "/industrial-warehouse-space-central-new-york": {
    title: "Industrial & Warehouse Space for Lease in Central New York | The Scripa Group",
    description:
      "Industrial, flex and warehouse space for lease or sale across Brewerton, Clay, Cicero, Liverpool, Baldwinsville, North Syracuse and Syracuse. Tenant and buyer representation from The Scripa Group, Brewerton NY. (315) 452-1200.",
    keywords:
      "industrial space Central New York, warehouse space for lease Syracuse, flex space Brewerton, industrial leasing Clay NY",
  },
  "/residential-services": {
    title: "Residential Real Estate Services | The Scripa Group, Brewerton NY",
    description:
      "Buying or selling a home in Brewerton, Cicero or the Syracuse area. Local residential agents, live MLS listings and straight answers. Call (315) 452-1200.",
    keywords:
      "residential real estate Brewerton NY, homes for sale Cicero NY, Syracuse area real estate agents",
  },
  "/property-management": {
    title: "Property Management | The Scripa Group, Brewerton NY",
    description:
      "Full service property management for owners across Central New York. Tenant screening, maintenance and clear reporting handled by one local team.",
    keywords:
      "property management Brewerton NY, rental management Central New York, property manager Syracuse",
  },
  "/development-advisory": {
    title: "Development & Advisory | The Scripa Group, Brewerton NY",
    description:
      "Development and advisory work for owners, investors and businesses across Central New York, from site review to leasing strategy and disposition.",
    keywords:
      "development advisory Central New York, commercial site review Syracuse, real estate consulting Brewerton",
  },
  "/listings": {
    title: "Listings | Commercial & Residential Property, The Scripa Group",
    description:
      "Browse commercial property from our own desk and live residential MLS listings across Brewerton, Cicero and Central New York. Call (315) 452-1200.",
    keywords:
      "Brewerton NY listings, Syracuse area homes for sale, commercial property Central New York",
  },
  "/team": {
    title: "Team | The Scripa Group, Brewerton NY",
    description:
      "Meet the agents and property managers behind The Scripa Group. One team covering commercial, residential and management across Central New York.",
    keywords:
      "Scripa Group team, Brewerton NY real estate agents, Central New York brokers",
  },
  "/videos": {
    title: "Films + Video Tours | The Scripa Group, Brewerton NY",
    description:
      "Property films, listing tours and market updates from The Scripa Group, shot on site across Brewerton and Central New York.",
    keywords:
      "Central New York property videos, Brewerton real estate films, listing video tours Syracuse",
  },
  "/resources": {
    title: "Resources | The Scripa Group, Brewerton NY",
    description:
      "Buyer and seller guides, neighborhood notes and relocation help for moving around Brewerton, Cicero and the greater Syracuse area.",
    keywords:
      "buyer guide Central New York, seller guide Syracuse, relocation resources Brewerton NY",
  },
  "/reviews": {
    title: "Client Reviews | The Scripa Group, Brewerton NY",
    description:
      "Client feedback on working with The Scripa Group for commercial, residential and property management across Central New York.",
    keywords:
      "Scripa Group reviews, Brewerton NY real estate reviews, Central New York brokerage feedback",
  },
  "/about": {
    title: "About | The Scripa Group, Brewerton NY",
    description:
      "A Central New York brokerage built on one team approach. More than 25 years of commercial, residential and management experience from Brewerton.",
    keywords:
      "about The Scripa Group, Brewerton NY brokerage, Central New York real estate company",
  },
  "/careers": {
    title: "Careers | The Scripa Group, Brewerton NY",
    description:
      "Join a brokerage that puts the team first. Roles for agents and property management staff in Brewerton and across Central New York.",
    keywords:
      "real estate careers Brewerton NY, agent jobs Central New York, property management jobs Syracuse",
  },
  "/contact": {
    title: "Contact Us | The Scripa Group, Brewerton NY",
    description:
      "Call (315) 452-1200, email the office, or visit 5771 Miller Road in Brewerton, NY. A person answers the phone, not a bot.",
    keywords:
      "contact Scripa Group, Brewerton NY real estate office, Syracuse area brokerage phone",
  },
  "/news": {
    title: "Scripa News | The Scripa Group, Brewerton NY",
    description:
      "Market notes, practical guidance and company updates from The Scripa Group on commercial and residential real estate in Central New York.",
    keywords:
      "Central New York real estate news, Brewerton market notes, Syracuse commercial property blog",
  },
  "/news/selling-commercial-property-central-new-york": {
    title: "Selling Commercial Property in Central New York | The Scripa Group",
    description:
      "A step-by-step look at selling a commercial property in Central New York, from preparing the numbers to buyer due diligence and closing.",
    keywords:
      "selling commercial property Central New York, commercial listing Syracuse, commercial sale due diligence",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp",
    type: "article",
  },
  "/news/property-management-central-new-york": {
    title: "Property Management in Central New York: What to Ask",
    description:
      "What Central New York owners should ask before hiring a property manager: tenant screening, leases, maintenance, rent collection and reporting.",
    keywords:
      "property management Central New York, property manager Brewerton NY, rental management Syracuse, landlord management Cicero",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3e025a8d-ae88-4110-beb4-a530eaabcd1d_compressed_image-3.webp",
    type: "article",
  },
  "/news/buying-commercial-land-central-new-york": {
    title: "Buying Commercial Land in Central New York: What to Check",
    description:
      "Zoning, utilities, site access and approvals: what to verify before buying commercial land or a building site in Central New York.",
    keywords:
      "buying commercial land Central New York, commercial building site Syracuse, zoning and site plan Clay NY, commercial land for sale Brewerton",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp",
    type: "article",
  },
  "/relocation": {
    title: "Relocation to Syracuse | The Scripa Group",
    description:
      "Moving to Syracuse or Central New York? Local guidance on towns, commutes and timing from a brokerage that lives and works here.",
    keywords:
      "relocation to Syracuse NY, moving to Central New York, Brewerton relocation help",
  },
  "/buyer-guide": {
    title: "Buyer Guide | The Scripa Group, Brewerton NY",
    description:
      "Six steps from first conversation to keys in hand, with what to check and what to ask at each stage of a Central New York purchase.",
    keywords:
      "home buying guide Central New York, first time buyer Syracuse, Brewerton buyer agent",
  },
  "/seller-guide": {
    title: "Seller Guide | The Scripa Group, Brewerton NY",
    description:
      "Pricing, prep, photography, showings and negotiation, laid out in the order they happen for sellers across Central New York.",
    keywords:
      "home selling guide Central New York, listing preparation Syracuse, Brewerton seller agent",
  },
  "/neighborhoods": {
    title: "Neighborhoods | Central New York, The Scripa Group",
    description:
      "A street level look at Brewerton, Cicero, Clay and the towns around Syracuse, from the team that works them every day.",
    keywords:
      "Brewerton neighborhoods, Cicero NY living, Clay NY real estate, Syracuse area towns",
  },
  "/standardized-operating-procedure": {
    title: "Standardized Operating Procedure | Scripa Group LLC",
    description:
      "Scripa Group LLC's signed and notarized Standardized Operating Procedure under New York Real Property Law 442-h, with the broker's three answers.",
    keywords:
      "standardized operating procedure New York, RPL 442-h, Scripa Group LLC broker requirements",
  },
  "/fair-housing": {
    title: "Fair Housing and Equal Housing Opportunity | The Scripa Group",
    description:
      "Equal Housing Opportunity. The Scripa Group's fair housing commitments, protected classes and how to file a complaint in New York State.",
    keywords:
      "fair housing New York, equal housing opportunity, NYS housing discrimination complaint",
  },
  "/privacy": {
    title: "Privacy Policy | The Scripa Group",
    description:
      "How The Scripa Group collects, uses and protects information submitted through this website, and how to request a copy, correction or deletion.",
    keywords:
      "Scripa Group privacy policy, real estate website privacy, data request New York brokerage",
  },
  "/accessibility": {
    title: "Accessibility Statement | The Scripa Group",
    description:
      "The Scripa Group's accessibility commitment for this website, with WCAG 2.1 AA as a working target and a clear way to report a barrier.",
    keywords:
      "website accessibility statement, WCAG 2.1 AA real estate, Scripa Group accessibility",
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const withoutTrailing = pathname.replace(/\/+$/, "");
  return withoutTrailing === "" ? "/" : withoutTrailing;
}

/** Resolve the metadata for a route, including the dynamic detail routes. */
export function resolveSeo(pathname: string): SeoEntry {
  const path = normalizePath(pathname);
  const exact = ROUTE_SEO[path];
  if (exact) return exact;
  if (/^\/listings\/[^/]+$/.test(path)) return LISTING_DETAIL_SEO;
  if (/^\/team\/[^/]+$/.test(path)) return AGENT_SEO;
  return NOT_FOUND_SEO;
}

/** Public, indexable paths that belong in the sitemap and the route manifest. */
export const INDEXABLE_PATHS: string[] = [
  "/",
  "/commercial-services",
  "/industrial-warehouse-space-central-new-york",
  "/residential-services",
  "/property-management",
  "/development-advisory",
  "/listings",
  "/team",
  "/videos",
  "/resources",
  "/reviews",
  "/about",
  "/careers",
  "/contact",
  "/news",
  "/news/selling-commercial-property-central-new-york",
  "/news/property-management-central-new-york",
  "/news/buying-commercial-land-central-new-york",
  "/relocation",
  "/buyer-guide",
  "/seller-guide",
  "/neighborhoods",
  "/standardized-operating-procedure",
  "/fair-housing",
  "/privacy",
  "/accessibility",
];

function setMeta(attribute: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setRobots(noindex: boolean): void {
  const existing = document.head.querySelector<HTMLMetaElement>(
    'meta[name="robots"][data-seo-managed="true"]',
  );
  if (!noindex) {
    if (existing) existing.remove();
    return;
  }
  const el = existing ?? document.createElement("meta");
  if (!existing) {
    el.setAttribute("name", "robots");
    el.setAttribute("data-seo-managed", "true");
    document.head.appendChild(el);
  }
  el.setAttribute("content", "noindex, nofollow");
}

/**
 * Write every managed tag for the current route. All values are rewritten on
 * each call, so nothing from the previous route can survive a navigation.
 */
export function applyRouteSeo(pathname: string): void {
  const seo = resolveSeo(pathname);
  const canonical = toAbsoluteUrl(normalizePath(pathname));
  const image = seo.image ?? DEFAULT_OG_IMAGE;
  const imageAlt = `${SITE_NAME} | ${seo.title.split("|")[0].trim()}`;

  document.title = seo.title;

  setMeta("name", "description", seo.description);
  setMeta("name", "keywords", seo.keywords);
  setCanonical(canonical);
  setRobots(Boolean(seo.noindex));

  setMeta("property", "og:title", seo.title);
  setMeta("property", "og:description", seo.description);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:type", seo.type ?? "website");
  setMeta("property", "og:site_name", SITE_NAME);
  setMeta("property", "og:locale", SITE_LOCALE);
  setMeta("property", "og:image", image);
  setMeta("property", "og:image:alt", imageAlt);

  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", seo.title);
  setMeta("name", "twitter:description", seo.description);
  setMeta("name", "twitter:image", image);
  setMeta("name", "twitter:image:alt", imageAlt);
}