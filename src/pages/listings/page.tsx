import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import ListingGrid from "@/components/feature/ListingGrid";
import { ListingFeedFallback, ListingFeedSkeleton } from "@/components/feature/ListingFeedState";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import useIdxListings from "@/hooks/useIdxListings";
import ListingsSearchPanel from "@/pages/listings/components/ListingsSearchPanel";
import IdxResidentialWidget from "@/pages/listings/components/IdxResidentialWidget";
import { CONTACT } from "@/mocks/site";
import { COMMERCIAL_LISTINGS, combineInventory } from "@/lib/listingSources";
import {
  applySearchToParams,
  deriveCities,
  filterListings,
  isSearchActive,
  parseSearchState,
  type PropertySearchState,
} from "@/lib/propertySearch";

type BrowseTab = "all" | "commercial" | "residential";

const TABS: { key: BrowseTab; label: string }[] = [
  { key: "all", label: "Featured Listings" },
  { key: "commercial", label: "Commercial" },
  { key: "residential", label: "Residential" },
];

const PAGE_SIZE = 9;

export default function ListingsPage() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [params, setParams] = useSearchParams();
  const { listings: feedListings, featured, loading, error, isEmpty, reload } = useIdxListings();

  const search = parseSearchState(params);
  const searching = isSearchActive(search);
  /** The residential tab reads straight from the live IDX Broker widget. */
  const residentialTab = !searching && params.get("type") === "residential";

  const rawTab = params.get("type");
  const tab: BrowseTab = rawTab === "commercial" || rawTab === "residential" ? rawTab : "all";

  /** Curated commercial property plus MLS residential inventory. */
  const inventory = combineInventory(feedListings);

  const cities = deriveCities(inventory);

  /**
   * The featured view shows the whole published inventory: the curated
   * commercial records plus the verified residential set.
   */
  const browseItems =
    tab === "commercial"
      ? COMMERCIAL_LISTINGS
      : tab === "residential"
        ? featured
        : combineInventory(featured);

  // Searching spans the whole published inventory, never just featured records.
  const items = searching ? filterListings(inventory, search) : browseItems;

  const rawPage = Number(params.get("page") ?? "1");
  const page = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;
  const visible = items.slice(0, page * PAGE_SIZE);

  const feedEmpty = !loading && !error && feedListings.length === 0 && featured.length === 0;

  /** The Commercial tab reads curated records, so it never waits on the MLS request. */
  const feedLoading = tab === "commercial" && !searching ? false : loading;
  const feedError = tab === "commercial" && !searching ? false : error;

  const updateSearch = (patch: Partial<PropertySearchState>) => {
    const next = applySearchToParams(params, { ...search, ...patch });
    next.delete("type");
    setParams(next, { replace: true });
  };

  const handleSearch = (query: string) => updateSearch({ q: query });

  const clearSearch = () => setParams({}, { replace: true });

  const loadMore = () => {
    const next = new URLSearchParams(params);
    next.set("page", String(page + 1));
    setParams(next, { replace: true });
  };

  const selectTab = (key: BrowseTab) => {
    if (key === "all") setParams({}, { replace: true });
    else setParams({ type: key }, { replace: true });
  };

  const heading = searching
    ? "Search results"
    : tab === "commercial"
      ? "Commercial properties"
      : tab === "residential"
        ? "Residential properties"
        : "Featured properties";

  const blurb = searching
    ? search.q
      ? `Active MLS listings from our brokerage that match “${search.q}”.`
      : "Active MLS listings from our brokerage that match your filters."
    : tab === "commercial"
      ? "Commercial, flex and investment space represented by our own team."
      : tab === "residential"
        ? "Live residential inventory from the MLS, updated as homes come on the market across Central New York."
        : "Commercial property from our own desk plus the residential listings our agents represent.";

  const emptyTitle = searching
    ? feedEmpty
      ? "Live inventory is unavailable"
      : search.q
        ? `No matches for “${search.q}”`
        : "No properties match those filters"
    : tab === "commercial"
      ? "No commercial listings right now"
      : isEmpty
        ? "No active listings right now"
        : "No residential listings right now";

  const emptyMessage = searching
    ? feedEmpty
      ? `The MLS feed has nothing published right now. Search the full Central New York MLS, or call ${CONTACT.phoneDisplay} and we will tell you what is available today.`
      : `Try a different city, ZIP code or MLS number, or loosen the filters. Only listings our brokerage publishes appear here, so some homes for sale will not show up.`
    : tab === "commercial"
      ? `Our commercial desk has nothing on the page this moment. Call ${CONTACT.phoneDisplay} and we will tell you what is coming available.`
      : `We publish only properties our own agents represent, so nothing unrelated shows up here. Search the full Central New York MLS, or call ${CONTACT.phoneDisplay} and we will tell you what is available today.`;

  useEffect(() => {
    document.title = searching
      ? search.q
        ? `${search.q} Property Search | The Scripa Group`
        : "Property Search | The Scripa Group"
      : tab === "commercial"
        ? "Commercial Listings | The Scripa Group"
        : tab === "residential"
          ? "Residential Listings | The Scripa Group"
          : "Listings | Commercial & Residential Property, The Scripa Group";
  }, [searching, search.q, tab]);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Listings"
        title={
          <>
            Property across
            <br />
            <span className="text-primary-500">Central New York.</span>
          </>
        }
        subtitle="Commercial and residential opportunities, updated as inventory comes on. Call any time for what is moving right now."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp"
      />

      {!residentialTab && (
        <ListingsSearchPanel
          search={search}
          cities={cities}
          active={searching}
          resultCount={items.length}
          loading={feedLoading}
          onChange={updateSearch}
          onSearch={handleSearch}
          onClear={clearSearch}
        />
      )}

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
                {heading}
              </h2>
              <p className="mt-3 text-foreground-700">{blurb}</p>
            </div>
            <a
              href={CONTACT.phoneHref}
              className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              <i className="ri-phone-fill text-primary-400" />
              Ask about availability
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-2 mb-10">
            {searching ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 text-primary-800 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-label">
                <i className="ri-search-line" aria-hidden="true" />
                Search results
              </span>
            ) : (
              TABS.map((f) => {
                const isActive = f.key === tab;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => selectTab(f.key)}
                    aria-pressed={isActive}
                    className={`rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-label transition-all cursor-pointer border ${
                      isActive
                        ? "bg-foreground-950 text-background-50 border-foreground-950"
                        : "bg-background-100 text-foreground-700 border-background-200 hover:border-foreground-950 hover:text-foreground-950"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })
            )}
            <span className="ml-auto text-[11px] uppercase tracking-[0.18em] text-foreground-500 font-label">
              {residentialTab
                ? "Live MLS inventory"
                : feedLoading
                  ? "Loading properties"
                  : `${items.length} ${items.length === 1 ? "Property" : "Properties"}`}
            </span>
          </div>

          {residentialTab ? (
            <IdxResidentialWidget />
          ) : feedLoading ? (
            <ListingFeedSkeleton count={6} />
          ) : feedError ? (
            <ListingFeedFallback
              onRetry={reload}
              title="We could not load the live feed"
              message={`The MLS feed did not answer. Try again in a moment, or call ${CONTACT.phoneDisplay} and we will tell you what is available today.`}
              note="No listings were shown rather than substituting unrelated properties."
            />
          ) : visible.length > 0 ? (
            <>
              <ListingGrid items={visible} />

              {items.length > visible.length && (
                <div className="mt-12 flex flex-col items-center gap-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-foreground-500 font-label">
                    Showing {visible.length} of {items.length}
                  </p>
                  <button
                    type="button"
                    onClick={loadMore}
                    className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-foreground-950 px-7 py-4 text-sm font-semibold text-foreground-950 transition-all hover:bg-foreground-950 hover:text-background-50"
                  >
                    Load more properties
                    <i
                      className="ri-arrow-down-line transition-transform group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
            </>
          ) : (
            <ListingFeedFallback
              onRetry={reload}
              title={emptyTitle}
              message={emptyMessage}
              note="Every property here is checked against our brokerage records before it appears."
            />
          )}
        </div>
      </section>

      <CTABand variant="red" eyebrow="Off market" title="Looking for something not listed here?" />
    </div>
  );
}