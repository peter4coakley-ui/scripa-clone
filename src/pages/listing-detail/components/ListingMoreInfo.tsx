import useScrollReveal from "@/hooks/useScrollReveal";
import ListingInfoRequest from "@/pages/listing-detail/components/ListingInfoRequest";
import { CONTACT } from "@/mocks/site";
import type { Listing } from "@/mocks/listings";
import { listingTitle } from "@/lib/listing";

const PACK_ITEMS = [
  {
    icon: "ri-price-tag-3-line",
    title: "Current pricing",
    text: "Sale price or asking rent, confirmed the day we send it.",
  },
  {
    icon: "ri-ruler-2-line",
    title: "Plans and dimensions",
    text: "Floor plans, site plans and square footage where we hold them.",
  },
  {
    icon: "ri-file-list-3-line",
    title: "Terms and paperwork",
    text: "Lease terms, offer details and the documents you will need to review.",
  },
  {
    icon: "ri-calendar-check-line",
    title: "A time to walk it",
    text: "Showings arranged directly with our team, around your schedule.",
  },
];

export default function ListingMoreInfo({ listing }: { listing: Listing }) {
  const ref = useScrollReveal<HTMLElement>();
  const name = listingTitle(listing);

  return (
    <section
      id="more-information"
      ref={ref}
      className="relative scroll-mt-24 overflow-hidden bg-foreground-950 text-background-50"
    >
      <div className="absolute inset-0 grain-overlay opacity-10 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-background-300 font-label"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              More information
            </div>
            <h2
              data-reveal
              className="mt-5 font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1]"
            >
              Everything else,
              <br />
              <span className="text-primary-500">on request.</span>
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-xl text-base md:text-lg text-background-200 leading-relaxed"
            >
              Not every detail belongs on a public page. Tell us what you need
              for {name} and we will send the property file over.
            </p>

            <div
              data-reveal
              className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {PACK_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-background-50/10 bg-background-50/[0.04] p-5"
                >
                  <span className="w-10 h-10 rounded-xl bg-primary-500 text-background-50 flex items-center justify-center">
                    <i className={`${item.icon} text-lg`} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-base tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-background-300 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-9 flex flex-col sm:flex-row gap-3">
              <a
                href={CONTACT.phoneHref}
                className="group inline-flex items-center justify-between gap-3 rounded-full border border-background-50/30 hover:bg-background-50 hover:text-foreground-950 font-semibold text-sm px-5 py-4 whitespace-nowrap cursor-pointer transition-all"
              >
                <span className="flex items-center gap-3">
                  <i className="ri-phone-fill" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </span>
                <i
                  className="ri-arrow-right-line transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-3 rounded-full border border-background-50/30 hover:bg-background-50 hover:text-foreground-950 font-semibold text-sm px-5 py-4 whitespace-nowrap cursor-pointer transition-all"
              >
                <i className="ri-mail-line" aria-hidden="true" />
                Email the team
              </a>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <div className="rounded-[28px] bg-background-50/[0.06] border border-background-50/10 p-2">
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] uppercase tracking-[0.22em] text-background-300 font-label">
                  Request details
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-background-200 font-label">
                  {listing.category} · {listing.area}
                </p>
              </div>
              <ListingInfoRequest
                propertyName={name}
                propertyArea={listing.area}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
