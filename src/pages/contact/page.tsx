import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import ContactSection from "@/components/feature/ContactSection";
import { BROKERAGE } from "@/lib/compliance";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let's start
            <br />
            <span className="text-primary-500">the conversation.</span>
          </>
        }
        subtitle="Call, email, or stop by the office on Miller Road. We answer the phone."
      />
      <ContactSection withForm />

      <section
        aria-labelledby="first-contact-disclosure"
        className="bg-background-100 border-t border-background-300 py-12 md:py-14"
      >
        <div className="px-6 md:px-10 lg:px-14 max-w-3xl">
          <h2
            id="first-contact-disclosure"
            className="font-heading font-extrabold text-xl md:text-2xl tracking-[-0.02em] text-foreground-950"
          >
            Two disclosures you should expect
          </h2>
          <p className="mt-3 text-sm text-foreground-700 leading-relaxed">
            New York requires a licensee to give you the Housing and Anti-Discrimination
            Disclosure (DOS-2156) at first substantive contact, and an agency disclosure
            before you agree to work together. Both are given in writing. Posting them on
            this website does not replace that delivery.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/fair-housing"
              className="inline-flex items-center gap-2 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-5 py-2.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Fair Housing and your rights
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
            <Link
              to="/standardized-operating-procedure"
              className="inline-flex items-center gap-2 rounded-full border border-background-400 hover:border-foreground-950 text-foreground-800 font-semibold text-sm px-5 py-2.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Standardized Operating Procedure
            </Link>
          </div>
          <p className="mt-5 text-xs text-foreground-600 leading-relaxed">
            {BROKERAGE.legalName} · {BROKERAGE.addressFull} · Office{" "}
            <a
              href={BROKERAGE.officePhoneHref}
              className="underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
            >
              {BROKERAGE.officePhoneDisplay}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}