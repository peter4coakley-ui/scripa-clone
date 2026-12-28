import { useState, type FormEvent } from "react";
import { IDX_SEARCH_SUGGESTIONS, buildIdxSearchUrl } from "@/lib/idxSearch";

/**
 * Homepage property search.
 *
 * The bar is drawn by this site rather than injected by the third party widget,
 * so it renders at every screen size and always has a working submit. A search
 * hands the visitor to the brokerage's own live IDX Broker results page in this
 * tab, using the documented IDX query parameters (see `src/lib/idxSearch.ts`).
 *
 * Layout contract:
 * - Below 640px the field and the button stack, each full width, so nothing is
 *   ever clipped by the hero column or pushes past the screen edge.
 * - From 640px up it becomes one long bar with the button on the right.
 * - The field is 16px on phones, which stops iOS zooming the page on focus.
 */
const SEARCH_FIELD_ID = "home-mls-search";

function goToResults(rawQuery: string): void {
  window.location.assign(buildIdxSearchUrl(rawQuery));
}

export default function MlsSearchBar() {
  const [query, setQuery] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToResults(query);
  };

  const runSuggestion = (value: string) => {
    setQuery(value);
    goToResults(value);
  };

  return (
    <div className="w-full min-w-0">
      <form
        role="search"
        onSubmit={onSubmit}
        className="box-border w-full min-w-0 rounded-xl bg-background-50 ring-1 ring-foreground-950/10 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.7)]"
      >
        <div className="flex w-full min-w-0 flex-col gap-2 p-2 sm:flex-row sm:items-center sm:gap-3 sm:p-2.5">
          <div className="flex w-full min-w-0 items-center gap-2.5 px-2.5 sm:flex-1 sm:gap-3 sm:pl-4">
            <i
              className="ri-search-line shrink-0 text-lg text-foreground-500 sm:text-xl"
              aria-hidden="true"
            />
            <label htmlFor={SEARCH_FIELD_ID} className="sr-only">
              Search properties by city, ZIP code, address or MLS number
            </label>
            <input
              id={SEARCH_FIELD_ID}
              name="q"
              type="search"
              inputMode="search"
              autoComplete="off"
              enterKeyHint="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="City, ZIP code, address or MLS #"
              className="box-border min-w-0 w-full flex-1 bg-transparent py-2.5 text-base font-medium text-foreground-950 outline-none placeholder:font-normal placeholder:text-foreground-500 sm:py-3.5 sm:text-lg"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary-500 px-6 py-3 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/40 sm:w-auto sm:px-7 sm:py-3.5"
          >
            <span>Search</span>
            <i className="ri-arrow-right-line text-base" aria-hidden="true" />
          </button>
        </div>
      </form>

      <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {IDX_SEARCH_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => runSuggestion(suggestion)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-background-50/25 bg-foreground-950/35 px-3 py-1.5 text-[11px] font-medium text-background-100 backdrop-blur-sm transition-colors hover:border-background-50/45 hover:bg-foreground-950/60 hover:text-background-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60 sm:text-[12px]"
          >
            {suggestion}
          </button>
        ))}
      </div>

    </div>
  );
}