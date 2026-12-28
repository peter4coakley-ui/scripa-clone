import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { BROKERAGE, OFFICIAL_LINKS, SOP } from "@/lib/compliance";

export default function StandardizedOperatingProcedurePage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Standardized Operating Procedure | Scripa Group LLC";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Standardized Operating Procedure"
        title={
          <>
            Standardized
            <br />
            <span className="text-primary-500">Operating Procedure.</span>
          </>
        }
        subtitle="Published by Scripa Group LLC under New York Real Property Law 442-h. Signed by the principal broker and notarized in Onondaga County on January 9, 2025."
      />

      <section className="bg-background-50 py-16 md:py-24">
        <div className="px-6 md:px-10 lg:px-14 max-w-4xl">
          <div
            data-reveal
            className="rounded-[28px] border border-background-200 bg-background-100 p-7 md:p-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-500 text-background-50 text-[10px] uppercase tracking-[0.2em] font-label px-3 py-1.5">
                <i className="ri-check-double-line" aria-hidden="true" />
                Signed and posted
              </span>
              <span className="text-[11px] uppercase tracking-[0.24em] text-foreground-500 font-label">
                Effective {SOP.acknowledgedDate}
              </span>
            </div>

            <h2 className="mt-5 font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
              What this procedure says
            </h2>
            <p className="mt-3 text-foreground-700 leading-relaxed">
              {BROKERAGE.legalName}, the Broker, makes this Standardized Operating
              Procedure available on any publicly available website and mobile device
              application maintained by the Broker and its licensees and teams. Copies are
              available to the public on request at the Broker's office location,{" "}
              {BROKERAGE.addressFull}.
            </p>

            <h3 className="mt-8 font-heading font-bold text-lg text-foreground-950">
              What the Broker requires of a prospective buyer
            </h3>
            <ul className="mt-4 space-y-3">
              {SOP.answers.map((a, i) => (
                <li
                  key={a.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-background-200 bg-background-50 px-5 py-4"
                >
                  <span className="flex items-start gap-4 min-w-0">
                    <span className="font-heading font-extrabold text-sm text-foreground-400 shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium text-foreground-950 min-w-0">
                      {a.label}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary-100 text-secondary-900 text-[11px] uppercase tracking-[0.14em] font-label px-3 py-1.5 shrink-0">
                    <i className="ri-close-line" aria-hidden="true" />
                    {a.answer}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 rounded-2xl bg-background-200/70 px-5 py-4 text-sm text-foreground-700 leading-relaxed">
              <span className="font-semibold text-foreground-950">Note on sellers.</span>{" "}
              {SOP.sellerCaveat}
            </p>
          </div>

          <div data-reveal className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
                  The signed procedure
                </h2>
                <p className="mt-2 text-foreground-700 leading-relaxed">
                  Acknowledged by {SOP.brokerSigner} before notary{" "}
                  {SOP.notaryName} in {SOP.county} on {SOP.acknowledgedDate}.
                </p>
              </div>
              <a
                href={SOP.documentSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-5 py-3 whitespace-nowrap cursor-pointer transition-colors"
              >
                Open full size
                <i className="ri-external-link-line text-xs" aria-hidden="true" />
              </a>
            </div>

            <figure className="mt-6">
              <a
                href={SOP.documentSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[24px] border border-background-300 bg-white p-2 md:p-3 shadow-sm hover:border-primary-400 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                aria-label="Open the signed Standardized Operating Procedure in a new tab"
              >
                <img
                  src={SOP.documentSrc}
                  alt={SOP.documentAlt}
                  title="Signed Standardized Operating Procedure, Scripa Group LLC"
                  width={1036}
                  height={1323}
                  className="w-full h-auto object-contain rounded-[18px]"
                />
              </a>
              <figcaption className="mt-3 text-xs text-foreground-600 leading-relaxed">
                Notarized acknowledgment: State of New York, County of {SOP.county}. Notary
                public {SOP.notaryName}, registration no. {SOP.notaryRegistration},
                commission expiring {SOP.notaryCommissionExpires}.
              </figcaption>
            </figure>
          </div>

          <div
            data-reveal
            className="mt-12 rounded-[28px] border border-background-200 bg-background-100 p-7 md:p-9"
          >
            <h2 className="font-heading font-extrabold text-xl text-foreground-950">
              Official sources
            </h2>
            <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
              The state publishes the rule and its guidance. Use these links rather than a
              saved copy, because the Department of State can revise them.
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={OFFICIAL_LINKS.dosSop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 font-semibold text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
                >
                  NYS Department of State: Standardized Operating Procedures
                  <i className="ri-external-link-line text-xs mt-1.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.rpl442h}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 font-semibold text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
                >
                  Real Property Law 442-h (official statute text)
                  <i className="ri-external-link-line text-xs mt-1.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.regAdvertising}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 font-semibold text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
                >
                  19 NYCRR 175.25 (real estate advertising)
                  <i className="ri-external-link-line text-xs mt-1.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div data-reveal className="mt-10">
            <p className="text-sm text-foreground-700 leading-relaxed">
              {BROKERAGE.legalName} · {BROKERAGE.addressFull} ·{" "}
              <a
                href={BROKERAGE.officePhoneHref}
                className="font-semibold text-foreground-950 underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
              >
                {BROKERAGE.officePhoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-xs text-foreground-600 leading-relaxed">
              Principal broker: {BROKERAGE.principalBroker}. This page reproduces the
              brokerage's own signed procedure. Nothing here is legal advice.
            </p>
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/fair-housing"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              Fair Housing
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              Contact us
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand variant="dark" eyebrow="Questions" title="Happy to walk you through it." />
    </div>
  );
}