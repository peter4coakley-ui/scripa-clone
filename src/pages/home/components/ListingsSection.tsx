import useScrollReveal from "@/hooks/useScrollReveal";
import { ListingsLink } from "@/components/feature/ListingGrid";
import IdxResidentialShowcase from "@/components/feature/IdxResidentialShowcase";
import { CONTACT } from "@/mocks/site";

/**
 * Homepage "Property worth looking at" section.
 *
 * The property cards are the official IDX Broker residential showcase, mounted
 * directly in the page through the same shared component the Residential
 * Listings page uses. No iframe, no separate document, one instance per tab.
 * The eyebrow, headline, browse link and closing phone row are unchanged.
 */
export default function ListingsSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="listings" ref={ref} className="bg-background-100 py-20 md:py-28 scroll-mt-24">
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
            <p data-reveal className="mt-5 max-w-xl text-foreground-700">
              Live residential inventory from the MLS, updated as homes come on the market
              across Central New York.
            </p>
          </div>
          <div data-reveal>
            <ListingsLink label="Browse all listings" />
          </div>
        </div>

        {/* No data-reveal here: the widget must boot in a visible container so
            it can measure its own width and paint correctly. */}
        <div>
          <IdxResidentialShowcase />
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <p className="text-foreground-600 text-sm">Want something specific?</p>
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