import { Link } from "react-router-dom";
import type { Listing } from "@/mocks/listings";
import { listingTitle } from "@/lib/listing";

export default function ListingDetailHero({ listing }: { listing: Listing }) {
  const name = listingTitle(listing);

  return (
    <section className="relative w-full overflow-hidden bg-foreground-950 text-background-50">
      <div className="absolute inset-0">
        {listing.img && (
          <img
            src={listing.img}
            alt={`${listing.category} property in ${listing.area}`}
            title={`${name} - ${listing.category} listing, The Scripa Group`}
            className="w-full h-full object-cover object-center opacity-70"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/80 via-foreground-950/55 to-foreground-950" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-10 lg:px-14 pt-32 md:pt-40 pb-14 md:pb-20">
        <div className="max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-background-300 font-label"
          >
            <Link
              to="/listings"
              className="hover:text-primary-400 transition-colors cursor-pointer"
            >
              Listings
            </Link>
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-s-line" aria-hidden="true" />
            </span>
            <span className="text-background-100">{listing.category}</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-500 text-background-50 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-label">
              {listing.category}
            </span>
            {listing.specs.slice(0, 1).map((spec) => (
              <span
                key={spec}
                className="rounded-full glass-dark px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-background-100 font-label"
              >
                {spec}
              </span>
            ))}
          </div>

          <h1 className="mt-6 font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[0.98]">
            {name}
          </h1>

          <p className="mt-5 flex items-center gap-2 text-base md:text-lg text-background-200">
            <span className="w-5 h-5 flex items-center justify-center text-primary-400">
              <i className="ri-map-pin-2-line" aria-hidden="true" />
            </span>
            {listing.area}
          </p>

          {listing.summary && (
            <p className="mt-4 max-w-2xl text-sm md:text-base text-background-300 leading-relaxed">
              {listing.summary}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            {listing.specs.map((spec) => (
              <span
                key={spec}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-background-200 font-label"
              >
                <i
                  className="ri-checkbox-blank-circle-fill text-[6px] text-primary-400"
                  aria-hidden="true"
                />
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
