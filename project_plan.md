# The Scripa Group Website Rebuild Plan

## 1. Project Description
Rebuild of the existing template into a website for **The Scripa Group**, a commercial and residential real estate brokerage in Brewerton, New York.

- Positioning: premium, media-forward brokerage covering commercial and residential sales, leasing, property management, and development advisory across Central New York.
- Target users: business owners relocating or expanding, investors, home buyers and sellers, and property owners who want management handled.
- Core value: 25+ years of experience, deep local market knowledge, and a "Together, Everyone Achieves More" team approach.
- Primary conversion action: phone call to (315) 452-1200. Secondary: submit a contact or careers enquiry.

The existing template keeps its layout structure, section rhythm, floating pill navigation, oversized hero typography, scroll reveals, and large-radius cards. All copy, branding, imagery, and business facts are replaced.

## 2. Page Structure
- `/` - Home
- `/commercial-services` - Commercial Services
- `/residential-services` - Residential Services
- `/property-management` - Property Management
- `/development-advisory` - Development & Advisory
- `/listings` - Listings
- `/team` - Team
- `/team/:slug` - Individual agent profile
- `/reviews` - Reviews
- `/about` - About
- `/careers` - Careers
- `/contact` - Contact Us
- `/news` - Scripa News
- `/relocation` - Relocation to Syracuse
- `/buyer-guide` - Buyer Guide
- `/seller-guide` - Seller Guide
- `/neighborhoods` - Neighborhoods
- `/standardized-operating-procedure` - Standardized Operating Procedure
- `*` - Not found

## 3. Core Features
- [x] Floating pill navigation with Services dropdown and click-to-call
- [x] Cinematic hero with real client photography, dark overlay, trust pill row
- [x] Four service cards
- [x] Three column listing grid, fed by a verified IDX feed of the brokerage's own inventory
- [x] Native property search: one search bar on the home hero and on `/listings`, plus city, type, beds, baths and price filters with URL backed state
- [x] Founder teaser with One Team mindset
- [x] Testimonials slider with real client quotes
- [x] Recently closed band on the home page showing sold properties with price and close date
- [x] Team grid with name slots and photo/bio placeholders
- [x] Individual agent profile pages with bio, contact card, social links, and current listings
- [x] Careers enquiry form (Form capability)
- [x] Contact block with address, click-to-call, and map
- [x] Site wide footer with full page list, Standardized Operating Procedure link, social icons
- [x] Mobile sticky call bar

## 4. Data Model Design
No database is required at launch for authored page content. Listing data is read live from IDX Broker through a Supabase edge function and cached in the `idx_cache` table.

### Verified listing inventory rules
- Only listings that can be proven to belong to The Scripa Group are published. Ownership is proven by a `listingAgentID` that matches an agent on the IDX account, or by a `listingOfficeID` that matches a brokerage office ID resolved from the IDX account.
- The brokerage name alone is never used as the ownership test.
- `idxPropType` drives the property type split. Residential covers single family, condo, townhouse, multi family and similar. Land, farm and unknown types are excluded rather than guessed.
- `idxStatus` / `propStatus` must be an active state. Pending, sold, closed, contingent, expired, withdrawn, leased and coming soon are excluded.
- "Featured Listings" on `/listings`, the home page featured grid and the showroom all read the verified active residential set. Broad MLS inventory is never a fallback.
- The feed fails closed. If ownership or type cannot be verified, the pages show an empty state with a full MLS search link and the office phone number instead of unrelated properties.

## 5. Backend / Third-party Integration Plan
- Database: Supabase, used for the IDX response cache only.
- IDX Broker: read through the `idx-listings` edge function using the account API key held in edge function secrets. Sources are `clients/featured`, `clients/listings` and `clients/supplemental`, paginated with `limit` and `offset`, de-duplicated by MLS id. `clients/agents` and `clients/offices` supply the ownership identifiers.

### Property search scope and known limitation
- The search UI is native to this site. No IDX Broker quick search widget or iframe is used anywhere.
- Search matches city, ZIP code, street address and MLS number across the complete verified feed returned by the edge function (every page it loads, every property type), with city, type, beds, baths, price filters and price sorting. Results are paginated in the browser at nine per page.
- Broader MLS inventory is not searchable here. The IDX Broker API documentation states the API does not return MLS property listing data except listings belonging to agents on the account, so there is no authorized server-side endpoint for the wider MLS feed.
- Missing capability, stated plainly: a full MLS search endpoint or an MLS level data feed (for example a RESO Web API / Bridge or Trestle feed) with its own credentials. Until one of those is connected, the native search covers our published inventory only, and the page links out to the authorized IDX showcase for full MLS search.
- Shopify: not used.
- Payments: not used (no online checkout at launch).
- Forms: enquiries and careers submissions use the built-in Form capability.
- Future: connect a backend so listings can be managed without code changes.

## 6. Development Phase Plan

### Phase 1: Brand system and shell
- Goal: establish the Scripa palette, typography, navigation, footer, and mobile call bar.
- Deliverable: finished global shell and design tokens.

### Phase 2: Home page
- Goal: full home page with all required sections in order.
- Deliverable: hero, services, listings, about teaser, testimonials, team, careers, contact.

### Phase 3: Service and core pages
- Goal: the four service pages, listings, team, reviews, about, careers, contact.
- Deliverable: complete primary navigation set.

### Phase 4: Supporting pages and polish
- Goal: news, relocation, buyer guide, seller guide, neighborhoods, standardized operating procedure.
- Deliverable: full footer link set plus SEO and mobile refinement.

### Phase 5: Agent profiles
- Goal: a dedicated page per team member that will hold their bio, contact info, social links, and current listings.
- Deliverable: `/team/:slug` profile pages reachable from the team grid, with clearly marked placeholders for details the client has not supplied yet.

### Phase 6: Verified IDX featured inventory
- Goal: stop publishing broad MLS stock on the featured surfaces.
- Deliverable: an ownership and property type verified feed, with an empty state that explains the situation instead of substituting unrelated properties.
- Dashboard dependency: if the account returns HTTP 204 for `clients/featured`, the brokerage must mark its own listings as Featured in the IDX Broker control panel, or populate `clients/supplemental`, before featured inventory can appear.
- Search: native bar on the hero and `/listings`, routing to `/listings?q=...`. Search reads the full verified feed, never only the featured set, so a home page search is not limited to residential featured inventory.

## Notes on placeholders
Client facts not yet supplied (team photos and bios, live listing data, email address, social handles, hero video) are rendered as clearly marked placeholders. No stats, license numbers, or team bios have been invented.