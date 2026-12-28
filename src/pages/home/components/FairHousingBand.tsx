import { Link } from "react-router-dom";
import {
  BROKERAGE,
  EQUAL_HOUSING_LOGO,
  FAIR_HOUSING_NOTICE,
} from "@/lib/compliance";

/**
 * Conspicuous homepage fair housing notice.
 *
 * Required by 19 NYCRR 175.29: the official notice must be prominently
 * displayed on the homepage. This band is not a replacement for the DOS-2156
 * disclosure delivered at first substantive contact.
 */
export default function FairHousingBand() {
  return (
    <section
      aria-labelledby="fair-housing-band-heading"
      className="bg-background-100 border-y border-background-300 py-14 md:py-16"
    >
      <div className="px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
          <img
            src={EQUAL_HOUSING_LOGO}
            alt="Equal Housing Opportunity logo"
            title="Equal Housing Opportunity"
            width={72}
            height={72}
            className="w-16 h-16 md:w-20 md:h-20 object-contain shrink-0"
          />

          <div className="flex-1">
            <p className="text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-3">
              Fair housing
            </p>
            <h2
              id="fair-housing-band-heading"
              className="font-heading font-extrabold text-2xl md:text-4xl tracking-[-0.03em] leading-[1.05] text-foreground-950"
            >
              Equal Housing Opportunity.
            </h2>
            <p className="mt-4 max-w-2xl text-foreground-700 leading-relaxed">
              {BROKERAGE.legalName} does business in accordance with the federal Fair
              Housing Act and the New York State Human Rights Law. We do not discriminate
              on the basis of any protected class, and we describe property by its
              features, not by who lives nearby.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={FAIR_HOUSING_NOTICE.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-[13px] leading-snug px-4 py-3 text-center cursor-pointer transition-colors sm:w-auto sm:px-5 sm:text-sm sm:whitespace-nowrap"
              >
                <i className="ri-government-line" aria-hidden="true" />
                Official NYS Fair Housing Notice ({FAIR_HOUSING_NOTICE.version})
                <i className="ri-external-link-line text-xs" aria-hidden="true" />
              </a>
              <Link
                to="/fair-housing"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-[13px] leading-snug px-4 py-3 cursor-pointer transition-colors sm:w-auto sm:px-5 sm:text-sm sm:whitespace-nowrap"
              >
                Fair housing and your rights
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}