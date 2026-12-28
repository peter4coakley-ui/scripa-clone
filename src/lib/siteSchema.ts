/**
 * Schema.org JSON-LD builder.
 *
 * Kept separate from the runtime Open Graph / Twitter manager on purpose: this
 * module only produces the graph, the component only injects it. Every value
 * below is verified on the visible site. No ratings, price ranges, licence
 * numbers or opening hours are asserted here.
 */

import { BROKERAGE } from "@/lib/compliance";
import { TEAM } from "@/mocks/team";
import { DEFAULT_OG_IMAGE, SITE_LOGO, SITE_NAME, getSiteOrigin, resolveSeo } from "@/lib/seo";

interface ArticleConfig {
  title: string;
  description: string;
  datePublished: string;
  image: string;
}

/**
 * Published Scripa News articles. Each entry is described only on its own URL.
 * Titles, dates and descriptions mirror the visible page and its metadata.
 */
const ARTICLES: Record<string, ArticleConfig> = {
  "/news/selling-commercial-property-central-new-york": {
    title: "Selling a Commercial Property in Central New York: What to Expect",
    description:
      "A step-by-step look at selling a commercial property in Central New York, from preparing the numbers to buyer due diligence and closing.",
    datePublished: "2026-12-04",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp",
  },
  "/news/property-management-central-new-york": {
    title: "Property Management in Central New York: What Owners Should Know Before Hiring",
    description:
      "What Central New York owners should ask before hiring a property manager: tenant screening, leases, maintenance, rent collection and reporting.",
    datePublished: "2026-12-19",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3e025a8d-ae88-4110-beb4-a530eaabcd1d_compressed_image-3.webp",
  },
  "/news/buying-commercial-land-central-new-york": {
    title: "Buying Commercial Land in Central New York: What to Check",
    description:
      "Zoning, utilities, site access and approvals: what to verify before buying commercial land or a building site in Central New York.",
    datePublished: "2026-12-26",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp",
  },
};

const AREA_SERVED = [
  "Brewerton, NY",
  "Cicero, NY",
  "Clay, NY",
  "Liverpool, NY",
  "North Syracuse, NY",
  "Baldwinsville, NY",
  "Syracuse, NY",
  "Central New York",
];

type JsonLd = Record<string, unknown>;

function organizationNode(origin: string): JsonLd {
  return {
    "@type": "RealEstateAgent",
    "@id": `${origin}/#organization`,
    name: SITE_NAME,
    legalName: BROKERAGE.legalName,
    url: `${origin}/`,
    telephone: BROKERAGE.officePhoneHref.replace("tel:", ""),
    image: DEFAULT_OG_IMAGE,
    logo: SITE_LOGO,
    description:
      "Commercial and residential real estate brokerage in Brewerton, New York. Sales, leasing, property management and development advisory across Central New York.",
    address: {
      "@type": "PostalAddress",
      streetAddress: BROKERAGE.addressLine1,
      addressLocality: "Brewerton",
      addressRegion: "NY",
      postalCode: "13029",
      addressCountry: "US",
    },
    areaServed: AREA_SERVED.map((name) => ({ "@type": "City", name })),
    knowsLanguage: "en-US",
  };
}

function websiteNode(origin: string): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: `${origin}/`,
    name: SITE_NAME,
    inLanguage: "en-US",
    publisher: { "@id": `${origin}/#organization` },
  };
}

function pageNodeType(path: string): string {
  if (path === "/contact") return "ContactPage";
  if (path === "/about") return "AboutPage";
  if (path === "/news") return "CollectionPage";
  return "WebPage";
}

function articleNode(origin: string, path: string, article: ArticleConfig): JsonLd {
  return {
    "@type": "BlogPosting",
    "@id": `${origin}${path}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    image: article.image,
    inLanguage: "en-US",
    mainEntityOfPage: { "@id": `${origin}${path}` },
    author: { "@id": `${origin}/#organization` },
    publisher: { "@id": `${origin}/#organization` },
  };
}

function agentSlug(path: string): string | null {
  const match = /^\/team\/([^/]+)$/.exec(path);
  return match ? match[1] : null;
}

/** Person markup built only from the facts already rendered on the profile. */
function agentNode(origin: string, path: string): JsonLd | null {
  const slug = agentSlug(path);
  if (!slug) return null;
  const member = TEAM.find((m) => m.slug === slug);
  if (!member) return null;

  const node: JsonLd = {
    "@type": "Person",
    "@id": `${origin}/team/${member.slug}#person`,
    name: member.name,
    url: `${origin}/team/${member.slug}`,
    worksFor: { "@id": `${origin}/#organization` },
  };

  if (member.role && member.role !== "Team Member") node.jobTitle = member.role;
  if (member.phoneHref) node.telephone = member.phoneHref.replace("tel:", "");
  if (member.email) node.email = member.email;
  if (member.photo) node.image = member.photo;

  return node;
}

/**
 * Returns the JSON-LD graph for a route, or null when the route must not be
 * described (unknown paths are excluded rather than described inaccurately).
 */
export function buildStructuredData(pathname: string): JsonLd | null {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const seo = resolveSeo(path);
  if (seo.noindex) return null;

  const origin = getSiteOrigin();
  const url = path === "/" ? `${origin}/` : `${origin}${path}`;
  const image = seo.image ?? DEFAULT_OG_IMAGE;

  const graph: JsonLd[] = [organizationNode(origin), websiteNode(origin)];

  const pageNode: JsonLd = {
    "@type": pageNodeType(path),
    "@id": `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#organization` },
    primaryImageOfPage: image,
    inLanguage: "en-US",
  };

  const article = ARTICLES[path];

  if (article) {
    pageNode.mainEntity = { "@id": `${origin}${path}#article` };
  }

  graph.push(pageNode);

  if (article) graph.push(articleNode(origin, path, article));

  const agent = agentNode(origin, path);
  if (agent) graph.push(agent);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}