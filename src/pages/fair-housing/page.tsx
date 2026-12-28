import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import {
  BROKERAGE,
  OFFICIAL_LINKS,
  EQUAL_HOUSING_LOGO,
  FAIR_HOUSING_NOTICE,
} from "@/lib/compliance";

const PROTECTED_CLASSES = [
  "Race",
  "Color",
  "National origin",
  "Religion",
  "Sex, including pregnancy and gender identity",
  "Sexual orientation",
  "Familial status, including children under 18",
  "Disability",
  "Age",
  "Marital status",
  "Military status",
  "Source of income, including lawful public assistance and housing vouchers",
  "Domestic violence victim status",
  "Arrest or conviction record",
  "Citizenship or immigration status",
  "Creed",
  "Ethnicity",
];

interface ResourceLink {
  label: string;
  href: string;
  note: string;
}

const RESOURCES: ResourceLink[] = [
  {
    label: "NYS Department of State: Fair Housing",
    href: OFFICIAL_LINKS.dosFairHousing,
    note: "The state agency page that hosts the official Fair Housing Notice and the enforcement program.",
  },
  {
    label: "Official NYS Housing and Anti-Discrimination Notice (PDF)",
    href: OFFICIAL_LINKS.dosHousingNoticePdf,
    note: "Current published version of the notice. The Department of State can update this file, so confirm the version before printing.",
  },
  {
    label: "19 NYCRR 175.29: notice display",
    href: OFFICIAL_LINKS.regFairHousingDisplay,
    note: "The rule that requires the notice to be posted in every office and on the brokerage website homepage.",
  },
  {
    label: "19 NYCRR 175.28: notification at first substantive contact",
    href: OFFICIAL_LINKS.regFairHousingNotification,
    note: "The rule that requires the disclosure form to be given to a consumer when substantive contact begins.",
  },
  {
    label: "Real Property Law 443: agency disclosure",
    href: OFFICIAL_LINKS.rpl443,
    note: "The agency disclosure form is a separate document from the fair housing disclosure.",
  },
  {
    label: "NYS Division of Human Rights: fair housing complaints",
    href: OFFICIAL_LINKS.dhr,
    note: "State complaint route for housing discrimination.",
  },
  {
    label: "U.S. Department of Housing and Urban Development",
    href: OFFICIAL_LINKS.hud,
    note: "Federal fair housing rights and the federal complaint process.",
  },
];

export default function FairHousingPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Fair Housing and Equal Housing Opportunity | The Scripa Group";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Fair Housing"
        title={
          <>
            Equal housing
            <br />
            <span className="text-primary-500">opportunity.</span>
          </>
        }
        subtitle="Every person who contacts this brokerage is entitled to the same service, the same information and the same access to property."
      />

      <section className="bg-background-50 py-16 md:py-24">
        <div className="px-6 md:px-10 lg:px-14 max-w-4xl">
          <div
            data-reveal
            id="equal-housing"
            className="rounded-[28px] border border-background-200 bg-background-100 p-7 md:p-10"
          >
            <div className="flex items-center gap-4">
              <img
                src={EQUAL_HOUSING_LOGO}
                alt="Equal Housing Opportunity logo"
                title="Equal Housing Opportunity"
                width={56}
                height={56}
                className="w-14 h-14 object-contain"
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label">
                  Statement of policy
                </p>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
                  Equal Housing Opportunity
                </h2>
              </div>
            </div>

            <p className="mt-6 text-foreground-700 leading-relaxed">
              {BROKERAGE.legalName} does business in accordance with the federal Fair
              Housing Act and the New York State Human Rights Law. We do not discriminate
              in the sale, rental, lease, financing or advertising of housing, and we do
              not steer any person toward or away from a neighborhood.
            </p>

            <h3 className="mt-8 font-heading font-bold text-lg text-foreground-950">
              Protected classes
            </h3>
            <p className="mt-2 text-foreground-700 leading-relaxed">
              Federal and New York State law protect people from housing discrimination
              based on the following characteristics. New York adds several protections
              beyond the federal list.
            </p>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2">
              {PROTECTED_CLASSES.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground-700">
                  <i
                    className="ri-check-line text-primary-500 mt-[2px] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-heading font-bold text-lg text-foreground-950">
              How we describe property
            </h3>
            <p className="mt-2 text-foreground-700 leading-relaxed">
              Listings on this site are described by objective features such as size,
              condition, zoning, price and location. We do not describe a neighborhood by
              the race, religion, ethnicity, family makeup, disability status or any other
              protected characteristic of the people who live there, and we do not make
              claims about whether a neighborhood is suitable for a particular group.
            </p>
          </div>

          <div data-reveal className="mt-10 rounded-[28px] border border-primary-200 bg-primary-50/60 p-7 md:p-10">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-primary-700 font-label mb-4">
              <span className="w-2 h-2 rounded-full bg-primary-500" aria-hidden="true" />
              Two different disclosures
            </div>
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
              A posted notice is not the first contact disclosure.
            </h2>
            <div className="mt-5 grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-heading font-bold text-foreground-950">
                  1. The posted Fair Housing Notice
                </p>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  Under 19 NYCRR 175.29, the official notice is displayed in the office and
                  on this website homepage. It is a standing public notice, available to
                  anyone at any time.
                </p>
              </div>
              <div>
                <p className="font-heading font-bold text-foreground-950">
                  2. The Housing and Anti-Discrimination Disclosure (DOS-2156)
                </p>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  Under 19 NYCRR 175.28, a licensee gives this form to every prospective
                  purchaser, tenant, seller or landlord at first substantive contact, and
                  the consumer acknowledges it. Posting a link on this site does not
                  replace that delivery, and this page is not a substitute for it.
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm text-foreground-700 leading-relaxed">
              If you are working with one of our agents and have not received the
              disclosure form in writing, ask for it. You can also call the office at{" "}
              <a
                href={BROKERAGE.officePhoneHref}
                className="font-semibold text-foreground-950 underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
              >
                {BROKERAGE.officePhoneDisplay}
              </a>
              .
            </p>
          </div>

          <div data-reveal className="mt-10 rounded-[28px] border border-background-200 bg-background-100 p-7 md:p-10">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-4">
              <span className="w-2 h-2 rounded-full bg-primary-500" aria-hidden="true" />
              The official posted notice
            </div>
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
              {FAIR_HOUSING_NOTICE.title}
            </h2>
            <p className="mt-2 text-foreground-700 leading-relaxed">
              This is the notice Scripa Group LLC posts in its office and publishes here, in
              the version issued by the New York State Department of State ({" "}
              {FAIR_HOUSING_NOTICE.version}). It is a standing public notice, available to
              anyone at any time.
            </p>

            <figure className="mt-6">
              <a
                href={FAIR_HOUSING_NOTICE.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[24px] border border-background-300 bg-white p-2 md:p-3 shadow-sm hover:border-primary-400 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                aria-label="Open the official NYS Housing and Anti-Discrimination Notice PDF in a new tab"
              >
                <img
                  src={FAIR_HOUSING_NOTICE.imageSrc}
                  alt={FAIR_HOUSING_NOTICE.imageAlt}
                  title="NYS Housing and Anti-Discrimination Notice"
                  width={1036}
                  height={1323}
                  className="w-full h-auto object-contain rounded-[18px]"
                />
              </a>
              <figcaption className="mt-3 text-xs text-foreground-600 leading-relaxed">
                Official notice, {FAIR_HOUSING_NOTICE.version}. Select the notice to open
                the current PDF published by the Department of State.
              </figcaption>
            </figure>
          </div>

          <div data-reveal className="mt-12">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
              Official resources
            </h2>
            <p className="mt-2 text-foreground-700 leading-relaxed">
              These links point to the state and federal sources. The Department of State
              controls the current text, so always use the link rather than a saved copy.
            </p>
            <ul className="mt-6 divide-y divide-background-200 border-y border-background-200">
              {RESOURCES.map((r) => (
                <li key={r.href} className="py-5">
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-2 font-heading font-bold text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
                  >
                    <span>{r.label}</span>
                    <i
                      className="ri-external-link-line text-xs mt-1.5 text-foreground-500 group-hover:text-primary-500"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">
                    {r.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="mt-12 rounded-[28px] bg-foreground-950 text-background-100 p-7 md:p-10">
            <h2 className="font-heading font-extrabold text-2xl tracking-[-0.03em] text-background-50">
              If you believe you were treated unfairly
            </h2>
            <p className="mt-3 text-background-200 leading-relaxed">
              You can raise a concern with the brokerage directly, and you can also file a
              complaint with a government agency. You do not need our permission to file.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-background-400 font-label">
                  NYS DOS Fair Housing Hotline
                </p>
                <a
                  href={BROKERAGE.fairHousingHotlineHref}
                  className="mt-1 block font-heading font-bold text-xl text-background-50 hover:text-primary-300 transition-colors cursor-pointer"
                >
                  {BROKERAGE.fairHousingHotline}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-background-400 font-label">
                  NYS DOS Division of Licensing Services
                </p>
                <a
                  href={BROKERAGE.regulatorPhoneHref}
                  className="mt-1 block font-heading font-bold text-xl text-background-50 hover:text-primary-300 transition-colors cursor-pointer"
                >
                  {BROKERAGE.regulatorPhone}
                </a>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.dhr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-background-50 text-foreground-950 font-semibold text-sm px-5 py-3 whitespace-nowrap cursor-pointer hover:bg-background-200 transition-colors"
              >
                File with NYS Division of Human Rights
                <i className="ri-external-link-line text-xs" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.hud}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-background-50/40 text-background-50 font-semibold text-sm px-5 py-3 whitespace-nowrap cursor-pointer hover:bg-background-50/10 transition-colors"
              >
                File with HUD
                <i className="ri-external-link-line text-xs" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/standardized-operating-procedure"
              className="inline-flex items-center gap-2 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Standardized Operating Procedure
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 rounded-full border border-background-400 hover:border-foreground-950 text-foreground-800 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/accessibility"
              className="inline-flex items-center gap-2 rounded-full border border-background-400 hover:border-foreground-950 text-foreground-800 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Accessibility
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        variant="dark"
        eyebrow="Talk to us"
        title="Questions about how we work?"
        subtitle="Call the Brewerton office and we will walk you through it."
      />
    </div>
  );
}