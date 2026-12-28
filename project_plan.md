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
- `/news/selling-commercial-property-central-new-york` - News article
- `/news/property-management-central-new-york` - News article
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
- "Featured Listings" on `/listings` and the home page featured grid read the verified active residential set. Broad MLS inventory is never a fallback.
- Commercial property is disconnected from the MLS entirely. The Commercial tab on `/listings`, the home page commercial filter, commercial related-listing cards and the commercial option in search all read a curated commercial set held in the site's own records (`src/lib/listingSources.ts`). Any commercial record arriving from the feed is dropped before it reaches the UI.
- The feed fails closed. If ownership or type cannot be verified, the pages show an empty state with a full MLS search link and the office phone number instead of unrelated properties.
- Exception: the residential tab of `/listings`, the `/residential-services` band and the homepage "Property worth looking at" section render the brokerage's supplied IDX Broker residential showcase widget (`200168`) in place of the site's own grid, and the homepage live listings carousel renders widget `200399`. Those widgets are broad MLS inventory, not the ownership verified set, and they are never used on the Commercial tab. See sections 10 and 12.

## 5. Backend / Third-party Integration Plan
- Database: Supabase, used for the IDX response cache only.
- IDX Broker: read through the `idx-listings` edge function using the account API key held in edge function secrets. Sources are `clients/featured`, `clients/listings` and `clients/supplemental`, paginated with `limit` and `offset`, de-duplicated by MLS id. `clients/agents` and `clients/offices` supply the ownership identifiers.

### Property search scope and known limitation
- The search UI is native to this site for the Featured Listings and Commercial tabs. The residential tab instead renders the supplied IDX Broker widget, which carries its own search controls; the site's native filter panel is hidden on that tab so two competing search surfaces never appear at once.
- Search matches city, ZIP code, street address and MLS number across the published inventory: the verified MLS residential feed plus the curated commercial records, with city, type, beds, baths, price filters and price sorting. Results are paginated in the browser at nine per page. Selecting the Commercial type searches only the curated commercial set.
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

### Phase 7: Commercial disconnected from the MLS
- Goal: commercial property is represented by the brokerage's own commercial desk, not by MLS records.
- Deliverable: the Commercial tab, home page commercial filter and related commercial cards render curated commercial records only, and the Commercial tab no longer waits on or shows the MLS request state.
- Search: the commercial type filter reads the curated set, so no MLS commercial record can appear in results.

## Notes on placeholders
Client facts not yet supplied (team photos and bios, live listing data, email address, social handles, hero video) are rendered as clearly marked placeholders. No stats, license numbers, or team bios have been invented.

## 8. Shared Compliance Disclosure Shell (NY Article 12-A)

Scope: a disclosure shell only. It does not change the listing integrations, the IDX wrapper logic, page layouts, or the commercial inventory. It is built as standalone components so the same shell can be dropped around an IDX-hosted wrapper.

### Shared components
- `src/lib/compliance.ts` - single source of verified brokerage facts, official government/statute links, the transcribed signed Standardized Operating Procedure, and the official Fair Housing notice asset. No license number, license type, or trade-group membership is asserted here that the brokerage has not confirmed.
- `src/components/feature/BrokerIdentification.tsx` - licensed entity name, office telephone, office address, principal broker. Rendered in the footer of every page.
- `src/components/feature/LegalNav.tsx` - always visible, keyboard reachable legal navigation (Fair Housing, SOP, Privacy, Accessibility). Used in the footer and the compliance bar.
- `src/components/feature/ComplianceBar.tsx` - shared equal housing notice plus official NYS DOS notice link, rendered above the footer on every page.
- `src/pages/home/components/FairHousingBand.tsx` - conspicuous homepage notice band, satisfying the 19 NYCRR 175.29 homepage display expectation.

### Disclosure routes
- `/fair-housing` - equal housing statement, protected classes, non-steering description standard, official DOS / HUD / DHR links, and an explicit explanation that the posted notice is separate from the DOS-2156 first substantive contact disclosure.
- `/standardized-operating-procedure` - the brokerage's own signed and notarized procedure under RPL 442-h. It repeats the broker's three answers (no photo identification requirement, no exclusive buyer broker agreement requirement, no pre-approval or proof of funds requirement), carries the seller caveat printed on the signed page, and displays the signed document image. Signed by Joseph Scripa on January 9, 2025 and notarized in Onondaga County by Kaitlyn E. Wise (reg. no. 01W6465390).
- `/privacy` - privacy policy covering form submissions, application data, technical data, retention and request routes.
- `/accessibility` - accessibility statement with WCAG 2.1 AA as a working target, stated as a goal rather than a certification.

### Verified facts used in the shell
- Licensed entity name: Scripa Group LLC, per the signed and notarized Standardized Operating Procedure (January 9, 2025) and its signature block. The marketing wordmark "The Scripa Group" is retained in brand and SEO titles only.
- Office of record: 5771 Miller Road, Brewerton, NY 13029.
- Office telephone: (315) 452-1200.
- Principal broker: Joseph (Joe) Scripa, signature block of the signed SOP.
- Official Fair Housing notice in use: NYS Housing and Anti-Discrimination Notice, Rev. 02/25, displayed on `/fair-housing` and linked from the homepage band and the shared compliance bar.

### Deliberately not asserted
- No specific New York license number or license classification is printed in the shared shell. Individual agent license numbers remain on their own profile pages.
- No REALTOR membership, MLS membership, or trade association affiliation is claimed anywhere in the shell.
- No competitor SOP text was copied or paraphrased. No policy answers were inferred.

### Status as of 2026-12-04

The brokerage has elected to publish the site now. The items below are therefore carried as **tracked follow-up items**, not hidden: they remain open obligations that must be closed by the brokerage, and none of them is satisfied by the website itself. Nothing on the site claims certified compliance.

Owner for every open item: principal broker, Joseph Scripa, unless noted.

### TRACKED FOLLOW-UP ITEMS (open at publish)
1. **RESOLVED - Standardized Operating Procedure supplied.** The signed, dated, notarized procedure was supplied and is published on `/standardized-operating-procedure` on January 9, 2025 acknowledgment. The three answers were confirmed by the broker as "does not require" for all three items before publication. Outstanding: the brokerage should confirm in writing that this is still the current procedure whenever it is materially changed.
2. **Partly resolved - broker identity.** The legal entity name now follows the signed SOP (Scripa Group LLC). Still outstanding: the license number(s) and license classification from the NYS Department of State license record. None are printed in the shell until confirmed.
3. **Public email address unconfirmed.** `info@scripagroup.com` is still an assumption carried from earlier content.
4. **Official government URLs require re-verification at launch.** Two URLs supplied in the brief (dos.ny.gov/fair-housing-guidance and dos.ny.gov/node/35691) could not be independently confirmed as live, so the pages link the verified official DOS pages instead. Government URLs move; re-check each one before publish.
5. **Agent licensing titles unverified.** Team members are labeled "Team Member" in existing content. Salesperson, associate broker, or broker titles must come from the DOS record before they are displayed as licensing titles.
6. **First substantive contact delivery is an operational control, not a website control.** The site now explains the obligation; the brokerage must still record delivery and acknowledgement of DOS-2156 and the agency disclosure for every consumer.
7. **Neighborhood and listing copy needs a non-steering review.** Existing neighborhood and listing descriptions were not rewritten in this task. Any description implying desirability based on protected characteristics must be removed. This is the highest-priority editing item still open.
8. **First substantive contact kit is not yet operational.** The brokerage still needs a written procedure for delivering and logging the DOS-2156 housing/anti-discrimination notice and the agency disclosure to every consumer, so item 6 above is auditable rather than informal.
9. **License number display decision is pending.** Once the DOS license record is confirmed in writing, decide whether the license number appears in the shared footer for all offices, or only on the contact and agent pages. Do not print it until the record is in hand.
10. **Team page licensing titles and photos.** Agent titles must be corrected from the DOS record, and the remaining photo/bio placeholders need client-supplied content.
11. **Live listing inventory review.** Confirm in the IDX Broker control panel that the brokerage's own active listings are marked Featured (or populated in `clients/supplemental`), and spot-check the published feed against the office's own records once the site is public.
12. **Public email and social handles.** Confirm the address published on the contact page, then align the footer and structured data.
13. **Government URL re-verification.** Re-check the DOS, NYSenate, Cornell LII, HUD, DHR and ADA links at each audit, and whenever a notice revision is issued. The Fair Housing notice must be updated when the DOS revises it beyond Rev. 02/25.
14. **Accessibility pass on the published site.** Run a real keyboard and screen reader pass, plus a contrast audit on mobile, after the domain is live. The accessibility page states a working target, not a certification.
15. **Publishing follow-through.** After the site goes live, submit the sitemap and verify indexing, and review the built-in traffic data after the first week.

## 9. Static IDX Broker Dynamic Wrapper

Scope: one standalone static asset only. No existing page, listing feature, DNS record, or domain setting is changed by this section.

- Source file: `public/idx-wrapper.html`
- Published URL: `https://scripare.com/idx-wrapper.html` (Vite copies `public/` verbatim into the build root, so the file is served as raw HTML, not as a React route).
- Content: faithful static reproduction of the site header (logo, pill navigation, dropdowns, call button), the mobile drawer, and the full footer including the newsletter form, brokerage identification, legal links, and social icons. All navigation and assets use absolute `https://scripare.com` or CDN URLs, and the CSS is self contained.
- Injection markers: exactly `<div id="idxStart"></div>` and `<div id="idxStop"></div>`, adjacent, inside `<main>` between the header and the footer.
- Indexing: `noindex, nofollow, noarchive, nosnippet, noimageindex`. The page is deliberately absent from navigation and from any sitemap.
- Hosting limitation: the host or reverse proxy must serve `/idx-wrapper.html` as a static file. If a catch all rewrite sends every path to the SPA shell, the wrapper will not render and IDX Broker has nothing to inject into. Confirm this after publishing, before pointing the IDX account at the URL.

## 10. Residential IDX Broker Widget on the Listings Page

Scope: the residential tab of the existing Listings page only. The IDX wrapper, the home page, the commercial section, DNS and domain settings are untouched.

- Route: `/listings?type=residential`.
- Additional placements (2026-12-13): `/residential-services` renders the same widget in a dark band between "How we help" and the other services strip, and the homepage "Property worth looking at" section renders it in place of the previous property card grid. All three mount points use the same widget `200168` and the same component, so a visitor moving between them reuses one instance.
- Shared component: `src/components/feature/IdxResidentialShowcase.tsx` holds the card shell, status pill, mount container, fallback and disclosures.
- Thin wrappers: `src/pages/listings/components/IdxResidentialWidget.tsx` re-exports the shared component for `/listings?type=residential` and `/residential-services`; `src/pages/home/components/ListingsSection.tsx` renders it directly. In both cases the section eyebrow, heading, tabs, call to action and closing band are unchanged.
- Homepage placement: only the property cards inside "Property worth looking at" were replaced. The eyebrow, the headline, the "Browse all listings" link, the phone row and the section styling are untouched, and no extra homepage section was added.
- Supplied embed: `<script charset="UTF-8" type="text/javascript" id="idxwidgetsrc-200168" src="https://listings.scripare.com/idx/widgets/200168"></script>`.
- Verified widget behavior (read from the live script response on 2026-12-11): the loader reads `#idxwidgetsrc-200168`, inserts a Vue 2.6 runtime and the showcase bundle from `//middleware.idxbroker.com/...` before the first `<script>` in the document, then inserts `<idx-listings-showcase id="idx-listings-showcase-200168">` immediately before the script element and appends one `<style>` to `document.body`. It is an adjacent insertion, not `document.write`.
- Embedding method (revised 2026-12-13): the iframe and `public/idx-residential-listings.html` were removed. The showcase now uses the same direct DOM architecture as the AI Smart Search widget and the homepage carousel: `src/lib/idxResidentialShowcase.ts` creates one script element with the exact id `idxwidgetsrc-200168` and the exact src, and appends it into a plain holder inside the listings section. No iframe, no srcdoc, no separate HTML document, no innerHTML, no sandbox. The loader runs in the real HTTPS document, which is the execution context it expects, and the protocol-relative `//middleware.idxbroker.com` dependencies resolve there.
- Single instance: one holder per widget id is kept for the life of the tab, parked off screen on cleanup and restored on mount. StrictMode, re-renders, tab switches and route changes never inject a second script or a second Vue app. Any stray duplicate `#idxwidgetsrc-200168` in the document is removed before injection.
- Sizing: natural. Because the widget lives in the page rather than a frame, it sizes itself, 100 percent width inside the same `px-6 md:px-10 lg:px-14` gutters as the surrounding sections. No fixed height, no nested scroll container and no clipping of the widget's own controls. A 320px loading placeholder is the only reserved space and it disappears the moment the widget paints.
- Load states are finite: loading, ready once `<idx-listings-showcase>` has rendered content, or failed (20s or a script error) with the MLS search, the office phone number, and a retry control. Retry tears the widget down and boots a clean instance. No permanent loader and no substituted listing data.
- Listing links and View All Results: a capturing click handler on the holder reads `event.composedPath()` (so anchors inside a shadow root are covered), resolves every anchor against `https://listings.scripare.com`, and calls `window.location.assign`, so a property card or the widget's own results link opens as a full page in this tab. `#`, `tel:`, `mailto:` and `javascript:` hrefs are ignored.
- Fallback: the supplied saved search `https://listings.scripare.com/idx/results/listings?idxID=d017&ccz=county&pt=1&a_propStatus%5B%5D=Active&per=25&county%5B%5D=173&county%5B%5D=189&county%5B%5D=165&county%5B%5D=192&county%5B%5D=859` is linked in the widget header and in the script failure state alongside the office phone number.
- Residential only: property type filtering belongs to the widget configuration in the IDX Broker control panel (Residential only property types on widget `200168`), not to page code. Page code cannot alter which listings the showcase returns.
- Compliance: the widget's own IDX and MLS attribution is preserved, and a data disclaimer plus Fair Housing and Standardized Operating Procedure links sit directly below it. The shared compliance bar still renders above the footer on every page.

## 11. Homepage Property Search (IDX AI Smart Search widget, top window results)

Scope: the homepage hero search bar only. The hero imagery, video, typography, animation, CTA row, trust pills, every other homepage section, the IDX dynamic wrapper, DNS, the commercial section and the property detail pages are unchanged.

- Decision (2026-12-13, revised): the hero runs the official IDX Broker AI Smart Search widget `200398` directly in the live React DOM, with no iframe, no sandbox, no srcdoc and no innerHTML. This supersedes the earlier native only bar.
- Why the earlier failure happened, and why it does not repeat: widget `200398` navigates whichever window it is mounted in (`openlinksinnewwindow: false`). Mounted in an iframe it painted the results website inside the tiny frame. Mounted naively with `innerHTML` its loader never executed. The fix is a real script element appended to a dedicated container in the homepage DOM, which is exactly the execution context the loader expects.
- Supplied embed: `<script charset="UTF-8" type="text/javascript" id="idxwidgetsrc-200398" src="https://listings.scripare.com/idx/widgets/200398"></script>`. The script element is created with `document.createElement`, given that exact id and src, and appended once.
- Single instance: `src/lib/idxSmartSearch.ts` keeps one holder element per widget id for the life of the tab. The holder is moved between the hero container and an off screen park node, so StrictMode, re-renders and route changes never inject a second script or a duplicate widget. Any stray duplicate `#idxwidgetsrc-200398` in the document is removed before injection.
- Guaranteed full page results: a capturing `submit` listener on the holder and on every open shadow root prevents the default submission, resolves the widget's own form fields and action into an absolute `https://listings.scripare.com/idx/results/listings` URL, and calls `window.location.assign`, so the whole tab leaves the marketing site. Field names generated by IDX Broker (`a_cityName`, `zipcode[]`, `bd`, `lp`, `hp`, `idxID`, `ccz`, `a_propStatus[]`, ...) are preserved verbatim. Forms also get `target="_top"` and their `submit` method is wrapped, so a script driven submit cannot target a nested frame. React Router never sees the submission, and no results page is fetched or injected into the homepage.
- Shadow DOM support: forms and anchors are discovered by walking open shadow roots, and clicks are read from `event.composedPath()`, so a widget rendered in a shadow tree is still handled and every `listings.scripare.com` link opens as a full page in this tab instead of a nested window.
- Failure handling: the placeholder shows a loading row while the widget boots. If the loader errors or nothing renders within 12 seconds, a native on brand search bar takes its place and still navigates to the live results page in this tab. It is hidden again the moment the widget renders, so two search surfaces never appear at once.
- URL builder: `buildIdxSearchUrl(query)` in `src/lib/idxSearch.ts` returns an absolute `https://listings.scripare.com/idx/results/listings` URL. It pins the account scope (`idxID=d017`, `ccz=county`, `pt=all`, `a_propStatus[]=Active`, `per=25`, the five market county IDs) so a free text search can never widen results beyond the brokerage's market. `pt=all` searches every IDX Broker property type in the account, so commercial and residential both appear.
- Free text mapping (IDX Broker documented parameters, "Search Queries For Custom Forms And Saved Links"): `3 beds` to `bd`, `2 baths` to `tb`, `under $400K` to `hp`, `over $250,000` to `lp`, `$250,000 to $400,000` to `lp` and `hp`, a 5 digit number to `zipcode[]`, `MLS 1234567` to `a_listingID`, a leading street number to `aw_address[]`, and any remaining words to `a_cityName`. State abbreviations and filler words are stripped first, so "Brewerton, NY" becomes a city search for Brewerton.
- Same tab navigation: submission calls `window.location.assign`, so the browser leaves the marketing site and renders the live IDX results as a normal full page. No iframe, no nested window, no `target="_blank"`.
- Component: `src/pages/home/components/MlsSearchBar.tsx`, rendered by `src/pages/home/components/Hero.tsx` in the same slot the old bar occupied. Brand pill with a translucent dark ring and white inner surface, 100 percent width, no fixed height, no scrollbars, responsive on mobile. Beneath it sit a discreet `Advanced property search` link to `https://listings.scripare.com/idx/search/advanced` and a one line note that live results open in this tab.
- Styling: `[data-idx-smart-search-holder]` rules in `src/index.css` constrain the widget to the bar (border box, no horizontal overflow, inputs never wider than the bar) and paint any `button[type="submit"]` or `input[type="submit"]` the widget renders in brand red with white text. Interiors rendered inside a shadow root cannot be reached by page CSS and keep the widget's own styling.
- Connected surfaces: the `/listings` search panel's escape hatch now calls `buildIdxSearchUrl(search.q)` and carries the on site query into the live MLS search; the empty state in `ListingFeedState` links to `IDX_MLS_SEARCH_URL`. Both previously pointed at the unrelated `scripagroup.idxbroker.com` root, which is no longer referenced.
- Scope: only the hero search block changed. The hero video, typography, CTA row, trust pills, every other homepage section, the IDX dynamic wrapper, the homepage carousel, DNS and the property detail pages are untouched.
- The site-native search bar (`src/components/feature/PropertySearchBar.tsx`) remains in use on `/listings`, where it filters the published inventory in place.

## 12. Homepage Live Listings Carousel (IDX Broker widget)

Scope: the homepage showroom band only. The hero, the video, the service cards, the featured grid, the stats, sold strip, about teaser, testimonials, fair housing band, contact section, the IDX dynamic wrapper, DNS and the property detail pages are unchanged.

- Decision (2026-12-13): the GSAP horizontal showroom (`HorizontalListings.tsx`) is replaced by an IDX Broker listings carousel widget. The showroom heading ("Scroll the portfolio.") and dark band are kept so the page rhythm is identical, but the property cards now come from IDX Broker rather than the site's own verified feed. This is broad MLS inventory and complements, rather than duplicates, the verified featured grid below it.
- Removed: `src/pages/home/components/HorizontalListings.tsx` and its homepage usage. No other page referenced it.
- Single source of truth: `src/lib/idxWidgets.ts` holds `IDX_CAROUSEL_WIDGET_ID`, `IDX_CAROUSEL_SCRIPT_ID` and `IDX_CAROUSEL_SCRIPT_SRC`. It points at widget `200399`, the dedicated Carousel widget created in IDX Broker (Design > Widgets > Legacy > Carousel) with the settings documented below. The `/listings` page keeps its own separate residential showcase widget `200168`; the two are independent.
- Supplied embed: `<script charset="UTF-8" type="text/javascript" id="idxwidgetsrc-200399" src="//listings.scripare.com/idx/widgets/200399"></script>`.
- Carousel widget settings as configured in IDX Broker: name `Homepage Live Listings Carousel`; heading, location, location list, price, min beds, min baths and min square footage blank; status `Active`; sort `Listing Date (Newest first)`; 3 columns; 9 listings; open links in new window `No`; display view all results link `Yes`; carousel arrows `Yes`; auto scroll `No`; layout `Below`; banners `#161616`; text `#FFFFFF`; arrows `#FFFFFF`; arrow background `#ED2224`; price reduced `#1E8E3E`; favorite `#ED2224`.
- Embedding method (revised 2026-12-13): the iframe and `public/idx-carousel-listings.html` were removed. The carousel now uses the same direct DOM architecture as the AI Smart Search widget: `src/lib/idxListingsCarousel.ts` creates one script element with the exact id `idxwidgetsrc-200399` and the exact src, and appends it into a plain holder inside the homepage section. No iframe, no srcdoc, no separate HTML document, no innerHTML, no sandbox. The loader runs in the real window, which is the execution context it expects.
- Why the iframe is unnecessary here: the protocol-relative `//middleware.idxbroker.com` dependencies resolve in the app because the site itself is served over HTTPS. The homepage is that real HTTPS document, so the widget boots in it directly. The `/listings` residential widget keeps its own static document because that loader is a different embed with a different injection pattern.
- Single instance: one holder per widget id is kept for the life of the tab, parked off screen on cleanup and restored on mount. StrictMode, re-renders and route changes never inject a second script or a second Vue app. Any stray duplicate `#idxwidgetsrc-200399` in the document is removed before injection.
- Component: `src/pages/home/components/IdxListingsCarousel.tsx` renders the dark band, heading, status pill, the mount container, the data disclaimer and the Fair Housing / Standardized Operating Procedure links. The card shell uses rounded header and footer segments instead of `overflow-hidden`, so carousel arrows cannot be clipped.
- Sizing: natural. Because the widget lives in the page rather than a frame, it sizes itself. No fixed height, no nested scroll container, 100 percent width inside the same `px-6 md:px-10 lg:px-14` gutters as the surrounding sections. A 300px loading placeholder is the only reserved space and it disappears the moment the widget paints.
- Listing links: a capturing click handler on the holder reads `event.composedPath()`, resolves every anchor against `https://listings.scripare.com`, and calls `window.location.assign`, so a listing click opens the full property page in this tab. `#`, `tel:`, `mailto:` and `javascript:` hrefs are ignored.
- Load states are finite: loading, ready once `<idx-listings-showcase>` has rendered content, or failed (15s or a script error) with the MLS search, the office phone number and a retry control. Retry tears the widget down and boots a clean instance. No permanent loader and no invented listings.
- Styling: `[data-idx-listings-carousel-holder]` rules in `src/index.css` keep the holder fluid, guarantee `box-sizing`, keep images inside the container, and set `overflow: visible`. Interiors inside the widget's shadow tree cannot be reached by page CSS.
- Fallback: the full MLS search `IDX_MLS_SEARCH_URL` from `src/lib/idxSearch.ts` is linked in the header, the slow state and the failure state alongside the office phone number.

## 13. SEO, Head Metadata and Structured Data

Scope: head metadata, structured data and the crawl files only. No visible page layout, copy or listing integration is changed.

- Route metadata registry: `src/lib/seo.ts` holds one entry per public route (title, description, keywords, optional social image and page type). Home title, description and keywords mirror the shared fallback metadata in `index.html`; the home canonical now uses the site's real domain, matching the existing `og:url`.
- Central head manager: `src/hooks/useRouteSeo.ts` is mounted exactly once in `src/components/feature/Layout.tsx`. On every pathname change `applyRouteSeo()` rewrites `document.title`, description, keywords, canonical, `og:*` and `twitter:*` and removes or adds the managed `robots` tag, so metadata from the previous route cannot survive a navigation. Exactly one tag exists per name/property/rel; missing tags are created, existing ones reused.
- Canonical URLs are absolute and built from `VITE_SITE_URL` at runtime, falling back to the current window origin in local preview. No domain is hard-coded in runtime SEO code.
- Dynamic detail routes (`/listings/:id`, `/team/:slug`) resolve to their own generated metadata entry rather than the not-found entry. Unknown paths resolve to a not-found entry with `noindex, nofollow`, and the not-found view runs the same manager so a stale title cannot leak into a 404.
- Structured data: `src/lib/siteSchema.ts` builds one `@graph` per route (RealEstateAgent, WebSite, the page node, plus BlogPosting for each news article in its `ARTICLES` map). `src/components/feature/StructuredData.tsx` injects it as a single `application/ld+json` script and removes it on the next route. JSON-LD injection is deliberately separate from the Open Graph/Twitter manager, and no JSON-LD lives in `index.html`.
- Truthfulness: the graph uses only verified facts from `src/lib/compliance.ts` (entity name, office address, office telephone) plus existing project image assets. No ratings, review counts, price ranges, licence numbers or opening hours are asserted.
- Page-level `document.title` effects that predate the manager are retained only where they are more specific than the registry (listing detail, listings tab state); the manager runs after them and remains authoritative for everything else.
- Crawl files: `public/sitemap.xml` is a page-only sitemap of the public, indexable static routes with one accurate `lastmod` per news article, and `public/robots.txt` is plain text that disallows the `noindex` IDX wrapper document and points at the sitemap. Dynamic detail routes are left out until their inventories can be enumerated.
- Not optimized, by design: `public/idx-wrapper.html` is a `noindex` IDX injection shell and stays out of navigation, the sitemap and the robots allow list.