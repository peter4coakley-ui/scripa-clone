import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { CONTACT } from "@/mocks/site";

export default function StandardizedOperatingProcedurePage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Standardized Operating Procedure | The Scripa Group";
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
        subtitle="New York State requires real estate brokers to publish a standardized operating procedure for prospective buyers and sellers."
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 max-w-3xl">
          <div
            data-reveal
            className="rounded-[28px] bg-background-100 border border-background-200 p-7 md:p-10"
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Disclosure
            </div>
            {/* PLACEHOLDER: insert the official Standardized Operating Procedure disclosure text supplied by the client or their counsel */}
            <p className="text-foreground-700 leading-relaxed">
              The official Standardized Operating Procedure disclosure text from
              The Scripa Group will be published here in full. If you need a
              copy before it is posted, contact the office and we will send it
              straight over.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <span className="w-11 h-11 rounded-2xl bg-primary-500 text-background-50 flex items-center justify-center shrink-0">
                  <i className="ri-phone-fill text-lg" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Call
                  </span>
                  <span className="block font-heading font-bold text-xl text-foreground-950 group-hover:text-primary-500 transition-colors">
                    {CONTACT.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <span className="w-11 h-11 rounded-2xl bg-foreground-950 text-background-50 flex items-center justify-center shrink-0">
                  <i className="ri-mail-fill text-lg" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Email
                  </span>
                  <span className="block text-foreground-900 group-hover:text-primary-500 transition-colors break-all">
                    {CONTACT.email}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div data-reveal className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              About The Scripa Group
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              Contact us
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        variant="dark"
        eyebrow="Questions"
        title="Happy to walk you through it."
      />
    </div>
  );
}
