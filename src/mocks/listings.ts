export type Listing = {
  id: string;
  category: string;
  area: string;
  img?: string;
  specs: string[];
  title?: string;
  comingSoon?: boolean;
  /** One line shown under the property name on the detail page. */
  summary?: string;
  /** Paragraphs for the "About this listing" block. */
  description?: string[];
  /** Google Maps query used for the location map. Falls back to the area. */
  mapQuery?: string;
  /** Live feed fields, present when the record comes from the MLS. */
  price?: number;
  priceLabel?: string;
  beds?: number;
  baths?: number;
  sqft?: number;
  status?: string;
  mlsNumber?: string;
  listingAgent?: string;
  officeName?: string;
  source?: "idx" | "manual";
  slug?: string;
  /** Path of this listing on the MLS showcase site, used to load its full photo set. */
  detailPath?: string;
};

export const LISTINGS: Listing[] = [
  {
    id: "listing-1",
    category: "Commercial",
    area: "North Syracuse, NY",
    title: "445-447 S. Main Street",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/968b9231-1bd4-4130-89ca-25fac6ff50a7_compressed_Available_445-447-S-Main-Street-1.webp",
    specs: ["Medical, Business", "Available"],
    summary:
      "A commercial building on S. Main Street in North Syracuse, offered for medical and business use.",
    description: [
      "445-447 S. Main Street is a commercial property in the Village of North Syracuse, north of the city of Syracuse in Onondaga County.",
      "The building is listed for medical and business occupancy. Space configuration, lease or sale terms and current pricing are confirmed directly by our commercial team.",
      "Request the property file and we will send what is on record along with a time to walk the space.",
    ],
    mapQuery: "445 S Main St, North Syracuse, NY 13212",
  },
  {
    id: "listing-2",
    category: "Residential",
    area: "Brewerton, NY",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp",
    specs: ["Single family", "Available"],
    summary:
      "A single family home in Brewerton, on the north shore of Oneida Lake.",
    description: [
      "A single family residential property in Brewerton, an Onondaga County village on the north shore of Oneida Lake.",
      "Bedroom count, lot size and current pricing are confirmed by our residential team before showings are arranged.",
      "Ask for the full listing profile and we will send the details along with available showing times.",
    ],
    mapQuery: "Brewerton, NY 13029",
  },
  {
    id: "listing-3",
    category: "Commercial",
    area: "Liverpool, NY",
    title: "1111 Vine Street",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/d06a7ca8-ca34-4a1f-8227-808c8428bfff_compressed_Available_1111-Vine-Street-1.webp",
    specs: ["Flex space, INDUSTRIAL", "Available"],
    summary: "Flex and industrial space at 1111 Vine Street in Liverpool.",
    description: [
      "1111 Vine Street is a commercial property in Liverpool, just north of the city of Syracuse.",
      "The space is listed as flex and industrial, suited to storage, light industrial and business uses. Suite sizes, clear heights and dock access are confirmed by our team.",
      "Request the space profile for current availability and lease terms.",
    ],
    mapQuery: "1111 Vine St, Liverpool, NY 13088",
  },
  {
    id: "listing-4",
    category: "Residential",
    area: "Central New York",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp",
    specs: ["Lot", "Available"],
    summary: "A residential land parcel in the Central New York market.",
    description: [
      "A residential lot listed in the Central New York market.",
      "Parcel size, frontage and utility access vary by site, so our team confirms the specifics before you make the trip.",
      "Ask for the parcel profile and current availability.",
    ],
    mapQuery: "Central New York, NY",
  },
  {
    id: "listing-5",
    category: "Commercial",
    area: "Baldwinsville, NY",
    title: "80 Smokey Hollow",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/52d4e78d-c509-4482-9444-89ddd8966f62_compressed_80-smokey-hollow-road-2-1.webp",
    specs: ["Space for lease"],
    summary: "Commercial space for lease at 80 Smokey Hollow in Baldwinsville.",
    description: [
      "80 Smokey Hollow is a commercial space offered for lease in Baldwinsville, a village on the Seneca River northwest of Syracuse.",
      "Suite size, lease term and build out details are confirmed by our commercial team.",
      "Request the lease profile and we will send the current terms.",
    ],
    mapQuery: "80 Smokey Hollow Rd, Baldwinsville, NY 13027",
  },
  {
    id: "listing-6",
    category: "Residential",
    area: "Central New York",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp",
    specs: ["Multi family", "Available"],
    summary: "A multi family property in the Central New York market.",
    description: [
      "A multi family residential property listed in Central New York, of interest to owner occupants and investors alike.",
      "Unit mix, current rents and operating details are shared by our team on request.",
      "Ask for the full property profile and a time to tour.",
    ],
    mapQuery: "Central New York, NY",
  },
  {
    id: "listing-7",
    category: "Commercial",
    area: "West Monroe, NY",
    title: "2844 State Route 49",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp",
    specs: ["Lot for sale", "Commercial capabilities"],
    summary:
      "A residential home with commercial zoning capabilities on State Route 49 in West Monroe.",
    description: [
      "For sale on State Route 49 in West Monroe, in Oswego County.",
      "The lot is listed with commercial capabilities on the corner of a high traffic, high visibility intersection.",
      "Acreage, frontage, zoning and utility access are confirmed by our team on request.",
    ],
    mapQuery: "2844 State Route 49, West Monroe, NY 13167",
  },
  {
    id: "listing-8",
    category: "Commercial",
    area: "Liverpool, NY",
    title: "7787 Oswego Road",
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/ac0715e0-7fa7-4e88-ac14-5043ccd7ba12_compressed_7787-oswego-road-1.webp",
    specs: ["One space for lease", "Building for sale"],
    summary:
      "A commercial property in the Central New York market, offered for sale or lease.",
    description: [
      "Commercial property for sale and one unit available for lease, suited to retail, office and mixed use occupancy.",
      "The address, available square footage, lease rate and sale price are confirmed directly by our commercial team before showings are arranged.",
      "Request the property file and we will send what is on record along with a time to walk the space.",
    ],
    mapQuery: "7787 Oswego Rd, Liverpool, NY 13090",
  },
];
