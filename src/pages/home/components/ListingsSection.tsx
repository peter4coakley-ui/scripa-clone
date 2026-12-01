import { useMemo } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import useIdxListings from "@/hooks/useIdxListings";
import ListingGrid, { ListingsLink } from "@/components/feature/ListingGrid";
import {
  ListingFeedFallback,
  ListingFeedSkeleton,
} from "@/components/feature/ListingFeedState";
import {
  DEFAULT_FILTERS,
  isFiltered as hasFilters,
  type PropertyFilters,
} from "@/lib/propertyFilters";
import { CONTACT } from "@/mocks/site";

interface ListingsSectionProps {
  filters?: PropertyFilters;
}

export default function ListingsSection({
  filters = DEFAULT_FILTERS,
}: ListingsSectionProps) {
  const ref = useScrollReveal<HTMLElement>();
  const { listings, featured, loading, isEmpty, reload } = useIdxListings();

  const isFiltered = hasFilters(filters);

  /**
   * Featured inventory is the verified residential set. A commercial filter
   * narrows the full verified set instead, so no unrelated MLS stock appears.
   */
  const pool = useMemo(
    () =>
      filters.type === "Commercial"
        ? listings.filter((listing) => listing.category === "Commercial")
        : featured,
    [filters.type, listings, featured],
  );

  const results = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase();
    return pool.filter((l) => {
      const matchType = filters.type === "all" || l.category === filters.type;
      const matchLocation =
        filters.location === "all" || l.area === filters.location;
      const matchKeyword =
        keyword === "" ||
        [l.category, l.area, ...l.specs]
          .join(" ")
          .toLowerCase()
          .includes(keyword);
      return matchType && matchLocation && matchKeyword;
    });
  }, [filters, pool]);

  return (
    <section
      id="listings"
      ref={ref}
      className="bg-background-100 py-20 md:py-28 scroll-mt-24"
    >
      <div className="px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Featured listings
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              Property worth
              <br />
              <span className="text-primary-500">looking at.</span>
            </h2>
          </div>
          <div data-reveal>
            <ListingsLink label="Browse all listings" />
          </div>
        </div>

        {isFiltered && (
          <div
            data-reveal
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground-700"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-background-50 border border-background-200 px-4 py-2">
              <i className="ri-filter-3-line text-primary-500" />
              <strong className="font-semibold text-foreground-950">
                {results.length}
              </strong>
              {results.length === 1 ? "match" : "matches"}
            </span>
            {filters.type !== "all" && (
              <span className="rounded-full bg-secondary-100 text-secondary-900 px-4 py-2">
                {filters.type}
              </span>
            )}
            {filters.location !== "all" && (
              <span className="rounded-full bg-secondary-100 text-secondary-900 px-4 py-2">
                {filters.location}
              </span>
            )}
            {filters.keyword.trim() !== "" && (
              <span className="rounded-full bg-secondary-100 text-secondary-900 px-4 py-2">
                {filters.keyword}
              </span>
            )}
          </div>
        )}

        {loading ? (
          <ListingFeedSkeleton />
        ) : isEmpty ? (
          <ListingFeedFallback
            onRetry={reload}
            title="No active listings right now"
            message="We publish only properties our own agents represent, so nothing unrelated shows up here. Search the full Central New York MLS, or call the office and we will tell you what is available today."
          />
        ) : results.length > 0 ? (
          <ListingGrid items={results} />
        ) : (
          <div
            data-reveal
            className="rounded-[28px] border border-background-200 bg-background-50 px-6 py-16 text-center"
          >
            <span className="mx-auto w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
              <i className="ri-search-eye-line text-2xl" />
            </span>
            <h3 className="mt-5 font-heading font-bold text-2xl text-foreground-950 tracking-[-0.01em]">
              No matches right now
            </h3>
            <p className="mt-2 text-foreground-700 max-w-md mx-auto">
              New inventory lands often. Tell us what you are after and we will
              watch the market for you.
            </p>
            <a
              href={CONTACT.phoneHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              <i className="ri-phone-fill text-primary-400" />
              Call {CONTACT.phoneDisplay}
            </a>
          </div>
        )}

        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <p className="text-foreground-600 text-sm">
            Want something specific?
          </p>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 text-foreground-950 font-semibold text-sm hover:text-primary-500 transition-colors cursor-pointer"
          >
            <i className="ri-phone-fill text-primary-500" />
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
