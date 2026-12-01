import { Link } from "react-router-dom";
import { LISTINGS, type Listing } from "@/mocks/listings";
import { listingTitle } from "@/lib/listing";

export default function ListingGrid({
  items = LISTINGS,
}: {
  items?: Listing[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((l, i) => {
        const isSlot = Boolean(l.comingSoon);
        const name = isSlot ? "Details coming soon" : listingTitle(l);

        const media = isSlot ? (
          <div className="relative aspect-[4/3] w-full bg-background-100 overflow-hidden">
            {l.img ? (
              <>
                <img
                  src={l.img}
                  alt={`Commercial property in ${l.area}`}
                  title="Commercial listing - The Scripa Group"
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute top-4 left-4 rounded-full bg-background-50/95 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-foreground-950 font-label">
                  {l.category}
                </span>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center px-8 text-center">
                <span className="w-14 h-14 rounded-full bg-background-50 border border-background-200 flex items-center justify-center text-primary-500">
                  <i className="ri-add-line text-2xl" />
                </span>
                <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                  Reserved space
                </p>
                <p className="mt-2 text-sm text-foreground-600">
                  Photo and details to follow
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full bg-background-200">
            {l.img ? (
              <img
                src={l.img}
                alt={`${l.category} property in ${l.area}`}
                title={`${name} - ${l.category} listing, The Scripa Group`}
                className="w-full h-full object-cover object-top"
              />
            ) : null}
            <span className="absolute top-4 left-4 rounded-full bg-background-50/95 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-foreground-950 font-label">
              {l.category}
            </span>
          </div>
        );

        const body = (
          <>
            {media}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-xl text-foreground-950 tracking-[-0.01em]">
                    {name}
                  </h3>
                  <p className="mt-1 text-sm text-foreground-600 flex items-center gap-1.5">
                    <i className="ri-map-pin-2-line text-primary-500" />
                    {l.area}
                  </p>
                  {l.priceLabel && (
                    <p className="mt-2 flex flex-wrap items-center gap-2 font-heading font-extrabold text-lg text-foreground-950 tracking-[-0.01em]">
                      {l.priceLabel}
                      {l.status && (
                        <span className="rounded-full bg-secondary-100 text-secondary-900 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] font-label">
                          {l.status}
                        </span>
                      )}
                    </p>
                  )}
                </div>
                <span
                  className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                    isSlot
                      ? "border-background-300 text-foreground-500"
                      : "border-background-300 text-foreground-700 group-hover:bg-primary-500 group-hover:text-background-50 group-hover:border-primary-500"
                  }`}
                >
                  <i
                    className={
                      isSlot ? "ri-phone-line" : "ri-arrow-right-up-line"
                    }
                  />
                </span>
              </div>
              <div className="mt-5 pt-4 border-t border-background-200 flex flex-wrap items-center gap-3">
                {l.specs.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground-600 font-label"
                  >
                    <i className="ri-checkbox-blank-circle-fill text-[5px] text-accent-500" />
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </>
        );

        if (isSlot) {
          return (
            <article
              key={l.id}
              data-reveal
              data-delay={(i % 3) * 0.08}
              data-cursor-label="Ask"
              className="group rounded-[28px] overflow-hidden bg-background-50 border border-background-300 border-dashed"
            >
              {body}
            </article>
          );
        }

        return (
          <Link
            key={l.id}
            to={`/listings/${l.id}`}
            data-reveal
            data-delay={(i % 3) * 0.08}
            data-cursor-label="View"
            className="group block rounded-[28px] overflow-hidden bg-background-50 border border-background-200 card-lift media-zoom cursor-pointer"
          >
            {body}
          </Link>
        );
      })}
    </div>
  );
}

export function ListingsLink({
  label = "See all listings",
}: {
  label?: string;
}) {
  return (
    <Link
      to="/listings"
      className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
    >
      {label}
      <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
        <i className="ri-arrow-right-line" />
      </span>
    </Link>
  );
}
