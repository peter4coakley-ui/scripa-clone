import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface PropertySearchBarProps {
  defaultValue?: string;
  /** When provided the caller owns the submission, otherwise the bar routes to /listings. */
  onSearch?: (query: string) => void;
  size?: "hero" | "inline";
}

const PLACEHOLDER = "Enter city, ZIP code, address or MLS #";
const LABEL = "Search properties by city, ZIP code, address or MLS number";

export default function PropertySearchBar({
  defaultValue = "",
  onSearch,
  size = "hero",
}: PropertySearchBarProps) {
  const [value, setValue] = useState(defaultValue);
  const navigate = useNavigate();

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();

    if (onSearch) {
      onSearch(query);
      return;
    }

    const params = new URLSearchParams();
    if (query) params.set("q", query);
    const search = params.toString();
    navigate(search ? `/listings?${search}` : "/listings");
  };

  if (size === "inline") {
    return (
      <form
        role="search"
        onSubmit={submit}
        className="flex w-full items-center gap-2 rounded-full border border-background-300 bg-background-50 py-1.5 pl-4 pr-1.5 box-border transition-all focus-within:border-primary-400 focus-within:ring-4 focus-within:ring-primary-500/10"
      >
        <i
          className="ri-search-line shrink-0 text-lg text-foreground-500"
          aria-hidden="true"
        />
        <label htmlFor="listing-property-search" className="sr-only">
          {LABEL}
        </label>
        <input
          id="listing-property-search"
          name="q"
          type="search"
          inputMode="search"
          autoComplete="off"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={PLACEHOLDER}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-foreground-950 outline-none placeholder:text-foreground-500"
        />
        {value !== "" && (
          <button
            type="button"
            onClick={() => setValue("")}
            aria-label="Clear search text"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-foreground-500 transition-colors hover:bg-background-100 hover:text-foreground-950 cursor-pointer"
          >
            <i className="ri-close-line text-base" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 cursor-pointer"
        >
          <i
            className="ri-search-line text-base md:hidden"
            aria-hidden="true"
          />
          <span className="hidden md:inline">Search</span>
          <span className="sr-only md:hidden">Search properties</span>
        </button>
      </form>
    );
  }

  return (
    <form role="search" onSubmit={submit} className="w-full">
      <div className="rounded-full bg-foreground-950/35 p-2 ring-1 ring-background-50/20 backdrop-blur-md shadow-[0_30px_70px_-35px_rgba(0,0,0,0.85)] md:p-2.5 box-border">
        <div className="flex items-center gap-2 rounded-full bg-background-50 py-1.5 pl-5 pr-1.5 box-border md:pl-7 md:py-2 md:pr-2">
          <label htmlFor="hero-property-search" className="sr-only">
            {LABEL}
          </label>
          <input
            id="hero-property-search"
            name="q"
            type="search"
            inputMode="search"
            autoComplete="off"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={PLACEHOLDER}
            className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-foreground-950 outline-none placeholder:font-normal placeholder:text-foreground-500 md:py-4 md:text-xl"
          />
          <button
            type="submit"
            aria-label="Search properties"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500 text-background-50 transition-colors hover:bg-primary-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/40 cursor-pointer md:h-auto md:w-auto md:gap-2 md:px-7 md:py-4"
          >
            <i className="ri-search-line text-xl" aria-hidden="true" />
            <span className="hidden text-[15px] font-semibold md:inline">
              Search
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
