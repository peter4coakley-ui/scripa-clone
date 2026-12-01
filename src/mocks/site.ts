export const CONTACT = {
  brand: "The Scripa Group",
  phoneDisplay: "(315) 452-1200",
  phoneHref: "tel:+13154521200",
  addressLine1: "5771 Miller Road",
  addressLine2: "Brewerton, NY 13029",
  addressFull: "5771 Miller Road, Brewerton, NY 13029",
  mapsQuery: "5771+Miller+Road,+Brewerton,+NY+13029",
  // PLACEHOLDER: confirm the public email address with the client
  email: "info@scripagroup.com",
  statusLabel: "BREWERTON NY - OPEN",
};

/**
 * Authorized IDX Broker showcase site for this brokerage. Used only as the
 * explicit escape hatch to full MLS inventory, never as the site's own search.
 */
export const MLS_SHOWCASE_URL = "https://scripagroup.idxbroker.com/";

export const SERVICE_NAV = [
  { label: "Commercial Services", to: "/commercial-services" },
  { label: "Residential Services", to: "/residential-services" },
  { label: "Property Management", to: "/property-management" },
  { label: "Development & Advisory", to: "/development-advisory" },
];

export const RESOURCE_LINKS = [
  {
    label: "Listings",
    to: "/listings",
    group: "Buy & Sell",
    icon: "ri-home-4-line",
    description:
      "Every active commercial and residential property we represent, updated as they come on.",
  },
  {
    label: "Buyer Guide",
    to: "/buyer-guide",
    group: "Buy & Sell",
    icon: "ri-key-2-line",
    description:
      "What to check, what to ask, and how an offer actually moves from signed to closed.",
  },
  {
    label: "Seller Guide",
    to: "/seller-guide",
    group: "Buy & Sell",
    icon: "ri-price-tag-3-line",
    description:
      "Pricing, prep, showings and timing, laid out in the order they happen.",
  },
  {
    label: "Neighborhoods",
    to: "/neighborhoods",
    group: "Live Local",
    icon: "ri-map-pin-2-line",
    description:
      "A street level look at Brewerton, Cicero, Clay and the towns around Syracuse.",
  },
  {
    label: "Relocation to Syracuse",
    to: "/relocation",
    group: "Live Local",
    icon: "ri-truck-line",
    description:
      "Moving here from out of state or out of country? Start with this one.",
  },
  {
    label: "Property Films",
    to: "/videos",
    group: "Watch",
    icon: "ri-film-line",
    description:
      "Listing tours, market updates and team stories, shot on site and worth a watch.",
  },
  {
    label: "Contact Us",
    to: "/contact",
    group: "Talk",
    icon: "ri-mail-line",
    description:
      "Call, email or stop by the Miller Road office. A person answers, not a bot.",
  },
];

export const ABOUT_NAV = [
  { label: "About Us", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "Scripa News", to: "/news" },
];

export const LISTING_NAV = [
  { label: "All Listings", to: "/listings" },
  { label: "Commercial", to: "/listings?type=commercial" },
  { label: "Residential", to: "/listings?type=residential" },
];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/commercial-services", dropdown: SERVICE_NAV },
  { label: "Listings", to: "/listings", dropdown: LISTING_NAV },
  { label: "About", to: "/about", dropdown: ABOUT_NAV },
  { label: "Resources", to: "/resources", dropdown: RESOURCE_LINKS },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Commercial Services", to: "/commercial-services" },
  { label: "Residential Services", to: "/residential-services" },
  { label: "Property Management", to: "/property-management" },
  { label: "Development & Advisory", to: "/development-advisory" },
];

export const FOOTER_COMPANY = [
  { label: "About", to: "/about" },
  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
  { label: "Reviews", to: "/reviews" },
  { label: "Scripa News", to: "/news" },
];

export const FOOTER_RESOURCES = [
  { label: "Listings", to: "/listings" },
  { label: "Buyer Guide", to: "/buyer-guide" },
  { label: "Seller Guide", to: "/seller-guide" },
  { label: "Neighborhoods", to: "/neighborhoods" },
  { label: "Relocation to Syracuse", to: "/relocation" },
  { label: "Films", to: "/videos" },
  { label: "Contact Us", to: "/contact" },
];

export const TRUST_PILLS = [
  "25+ YEARS EXPERIENCE",
  "SALES + LEASING",
  "PROPERTY MANAGEMENT",
  "BREWERTON NY",
];
