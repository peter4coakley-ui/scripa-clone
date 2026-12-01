import PropertySearchBar from "@/components/feature/PropertySearchBar";
import { MLS_SHOWCASE_URL } from "@/mocks/site";
import {
  BATH_OPTIONS,
  BED_OPTIONS,
  MAX_PRICE_OPTIONS,
  PRICE_OPTIONS,
  type PropertySearchState,
} from "@/lib/propertySearch";

interface ListingsSearchPanelProps {
  search: PropertySearchState;
  cities: string[];
  active: boolean;
  resultCount: number;
  loading: boolean;
  onChange: (patch: Partial<PropertySearchState>) => void;
  onSearch: (query: string) => void;
  onClear: () => void;
}

const selectClass =
  "w-full min-w-0 box-border cursor-pointer rounded-full border border-background-300 bg-background-50 px-4 py-2.5 text-sm text-foreground-950 transition-colors hover:border-foreground-400 focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-500/10";

const labelClass =
  "block mb-1.5 text-[10px] uppercase tracking-[0.2em] text-foreground-500 font-label";

export default function ListingsSearchPanel({
  search,
  cities,
  active,
  resultCount,
  loading,
  onChange,
  onSearch,
  onClear,
}: ListingsSearchPanelProps) {
  return (
    <section className="relative bg-foreground-950 pb-14 md:pb-20">
      <div className="px-4 sm:px-6 md:px-8">
        <div className="mx-auto w-full max-w-[1680px] rounded-[26px] border border-background-300/70 bg-background-50 p-5 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.6)] md:rounded-[40px] md:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-foreground-500 font-label">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              Property search
            </span>
            <a
              href={MLS_SHOWCASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground-600 transition-colors hover:text-primary-500"
            >
              Search the full MLS
              <i
                className="ri-arrow-right-up-line text-sm transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <PropertySearchBar
            size="inline"
            defaultValue={search.q}
            onSearch={onSearch}
          />

          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
            <div className="min-w-0 col-span-2 md:col-span-1">
              <label htmlFor="filter-city" className={labelClass}>
                City
              </label>
              <select
                id="filter-city"
                name="city"
                value={search.city}
                onChange={(event) => onChange({ city: event.target.value })}
                className={selectClass}
              >
                <option value="all">Any city</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-category" className={labelClass}>
                Type
              </label>
              <select
                id="filter-category"
                name="category"
                value={search.category}
                onChange={(event) =>
                  onChange({
                    category: event.target
                      .value as PropertySearchState["category"],
                  })
                }
                className={selectClass}
              >
                <option value="all">All types</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-beds" className={labelClass}>
                Beds
              </label>
              <select
                id="filter-beds"
                name="beds"
                value={search.beds}
                onChange={(event) => onChange({ beds: event.target.value })}
                className={selectClass}
              >
                <option value="any">Any</option>
                {BED_OPTIONS.map((value) => (
                  <option key={value} value={value}>
                    {value}+
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-baths" className={labelClass}>
                Baths
              </label>
              <select
                id="filter-baths"
                name="baths"
                value={search.baths}
                onChange={(event) => onChange({ baths: event.target.value })}
                className={selectClass}
              >
                <option value="any">Any</option>
                {BATH_OPTIONS.map((value) => (
                  <option key={value} value={value}>
                    {value}+
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-min-price" className={labelClass}>
                Min price
              </label>
              <select
                id="filter-min-price"
                name="minPrice"
                value={search.minPrice}
                onChange={(event) => onChange({ minPrice: event.target.value })}
                className={selectClass}
              >
                {PRICE_OPTIONS.map((option) => (
                  <option
                    key={`min-${option.value || "none"}`}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-max-price" className={labelClass}>
                Max price
              </label>
              <select
                id="filter-max-price"
                name="maxPrice"
                value={search.maxPrice}
                onChange={(event) => onChange({ maxPrice: event.target.value })}
                className={selectClass}
              >
                {MAX_PRICE_OPTIONS.map((option) => (
                  <option
                    key={`max-${option.value || "none"}`}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="filter-sort" className={labelClass}>
                Sort
              </label>
              <select
                id="filter-sort"
                name="sort"
                value={search.sort}
                onChange={(event) =>
                  onChange({
                    sort: event.target.value as PropertySearchState["sort"],
                  })
                }
                className={selectClass}
              >
                <option value="relevance">Default order</option>
                <option value="price-asc">Price low to high</option>
                <option value="price-desc">Price high to low</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-background-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-foreground-600">
              Search runs across every active listing our brokerage publishes
              from the MLS. Full MLS inventory is not available through this
              connection.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.18em] text-foreground-500 font-label">
                {loading
                  ? "Searching"
                  : active
                    ? `${resultCount} ${resultCount === 1 ? "match" : "matches"}`
                    : `${resultCount} listed`}
              </span>
              {active && (
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground-950 px-4 py-2 text-xs font-semibold text-background-50 transition-colors hover:bg-foreground-800"
                >
                  <i
                    className="ri-close-circle-line text-sm"
                    aria-hidden="true"
                  />
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
