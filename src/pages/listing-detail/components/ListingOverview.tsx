import useScrollReveal from "@/hooks/useScrollReveal";
import { CONTACT } from "@/mocks/site";
import type { Listing } from "@/mocks/listings";
import { listingMapQuery, listingTitle } from "@/lib/listing";

export default function ListingOverview({ listing }: { listing: Listing }) {
  const ref = useScrollReveal<HTMLElement>();
  const name = listingTitle(listing);

  const isAvailable = listing.specs.some(
    (s) => s.toLowerCase() === "available",
  );
  const propertyType =
    listing.specs.filter((s) => s.toLowerCase() !== "available").join(", ") ||
    "On request";

  const rows = [
    { label: "Category", value: listing.category },
    { label: "Property type", value: propertyType },
    { label: "Location", value: listing.area },
    {
      label: "Status",
      value: listing.status ?? (isAvailable ? "Available" : "On request"),
    },
    { label: "Price", value: listing.priceLabel ?? "On request" },
    ...(listing.mlsNumber
      ? [{ label: "MLS number", value: listing.mlsNumber }]
      : []),
    ...(listing.listingAgent
      ? [{ label: "Listing agent", value: listing.listingAgent }]
      : []),
    ...(listing.officeName
      ? [{ label: "Listing office", value: listing.officeName }]
      : []),
    { label: "Property file", value: "Available on request" },
  ];

  const paragraphs =
    listing.description && listing.description.length > 0
      ? listing.description
      : ["Details for this property are confirmed by our team on request."];

  return (
    <section ref={ref} className="bg-background-50 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              The property
            </div>
            <h2
              data-reveal
              className="mt-5 font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              About this listing
            </h2>

            <div data-reveal className="mt-6 space-y-4">
              {paragraphs.map((text) => (
                <p
                  key={text}
                  className="text-base md:text-lg text-foreground-700 leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>

            <div data-reveal className="mt-12">
              <h3 className="font-heading font-bold text-xl md:text-2xl tracking-[-0.01em] text-foreground-950">
                Property details
              </h3>
              <dl className="mt-6 border-t border-background-200">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-6 py-4 border-b border-background-200"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-foreground-500 font-label mt-1">
                      {row.label}
                    </dt>
                    <dd className="min-w-0 text-right font-heading font-semibold text-base text-foreground-950">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-foreground-500">
                Figures are confirmed in writing by the listing team before any
                offer or lease.
              </p>
            </div>

            <div data-reveal className="mt-12">
              <h3 className="font-heading font-bold text-xl md:text-2xl tracking-[-0.01em] text-foreground-950">
                Location
              </h3>
              <p className="mt-2 text-sm text-foreground-600">{listing.area}</p>
              <div className="mt-5 rounded-[24px] overflow-hidden border border-background-200 aspect-[16/9] bg-background-200">
                <iframe
                  title={`Map of ${name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(listingMapQuery(listing))}&z=13&output=embed`}
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div
              data-reveal
              className="lg:sticky lg:top-28 rounded-[28px] border border-background-200 bg-background-100 p-6 md:p-7"
            >
              {listing.img && (
                <div className="rounded-[20px] overflow-hidden aspect-[16/10] bg-background-200">
                  <img
                    src={listing.img}
                    alt={`${listing.category} property in ${listing.area}`}
                    title={`${name} - The Scripa Group`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Price
                  </p>
                  <p className="mt-1 font-heading font-extrabold text-2xl text-foreground-950">
                    {listing.priceLabel ?? "On request"}
                  </p>
                </div>
                <span className="rounded-full bg-secondary-100 text-secondary-900 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-label">
                  {listing.status ?? (isAvailable ? "Available" : "Ask us")}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-5 py-4 whitespace-nowrap cursor-pointer transition-all"
                >
                  <span className="flex items-center gap-3">
                    <i
                      className="ri-phone-fill text-primary-400"
                      aria-hidden="true"
                    />
                    Call {CONTACT.phoneDisplay}
                  </span>
                  <i
                    className="ri-arrow-right-line transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#more-information"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-5 py-4 whitespace-nowrap cursor-pointer transition-all"
                >
                  <span className="flex items-center gap-3">
                    <i className="ri-mail-send-line" aria-hidden="true" />
                    Request information
                  </span>
                  <i
                    className="ri-arrow-down-line transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-background-300 space-y-3 text-sm text-foreground-700">
                <p className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-background-50 border border-background-200 flex items-center justify-center text-foreground-900 shrink-0">
                    <i className="ri-time-line" aria-hidden="true" />
                  </span>
                  Showings are arranged directly with the listing team.
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-background-50 border border-background-200 flex items-center justify-center text-foreground-900 shrink-0">
                    <i className="ri-file-text-line" aria-hidden="true" />
                  </span>
                  Full file, plans and terms sent on request.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
