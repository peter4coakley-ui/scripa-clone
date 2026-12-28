import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { CONTACT } from "@/mocks/site";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/a5eb8dcf-7f49-4ea0-bc09-ced1e0d78363_compressed_fixed-1-2048x1152-1-480x276-1.webp";

const COVERAGE = [
  {
    icon: "ri-building-4-line",
    title: "Warehouse and distribution space",
    body: "Buildings and bays for storage, shipping and receiving, from single-tenant warehouses to larger distribution footprints.",
  },
  {
    icon: "ri-home-gear-line",
    title: "Flex space",
    body: "Combined office and shop layouts that keep management up front and operations in the back.",
  },
  {
    icon: "ri-tools-line",
    title: "Light industrial and contractor space",
    body: "Space for trades, service businesses and light manufacturing, matched to power, access and yard needs.",
  },
  {
    icon: "ri-layout-grid-line",
    title: "Small-bay and multi-tenant units",
    body: "Right-sized suites in multi-tenant industrial buildings for businesses that do not need a full building.",
  },
  {
    icon: "ri-map-pin-2-line",
    title: "Industrial land and site selection",
    body: "Site review for expanding businesses, from zoning and permitted use to access and expansion room.",
  },
  {
    icon: "ri-exchange-funds-line",
    title: "Sale-leaseback and repositioning",
    body: "Owners looking to unlock equity or reposition an owner-occupied building get help with the numbers and the plan.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Requirements call",
    body: "A short conversation about size, power, truck access, ceiling needs, timing and budget. That gives us the criteria that matter before we look at a single listing.",
  },
  {
    n: "02",
    title: "Market scan",
    body: "We scan available industrial buildings across Brewerton, Clay, Cicero, Liverpool, Baldwinsville, North Syracuse and Syracuse, then filter to the ones that genuinely fit.",
  },
  {
    n: "03",
    title: "Property tours",
    body: "We walk the buildings with you, checking access, clear height, door counts and condition, and point out what each space would need before you commit.",
  },
  {
    n: "04",
    title: "Side-by-side cost comparison",
    body: "We lay every option next to the others on real occupancy cost: base rent plus taxes, insurance and common area maintenance, plus tenant improvements, free rent and lease term.",
  },
  {
    n: "05",
    title: "Offer and lease through diligence",
    body: "Letter of intent, lease negotiation and coordination through due diligence, inspections and the work needed before occupancy.",
  },
];

const CHECKLIST = [
  {
    title: "Clear height and column spacing",
    body: "Measure usable clear height under the lowest obstruction and check column spacing against how you will rack or lay out the floor.",
  },
  {
    title: "Truck court and doors",
    body: "Confirm truck court depth, turning room, and the number of dock doors and drive-in doors, then match them to your delivery schedule.",
  },
  {
    title: "Available power",
    body: "Ask about three-phase service, amperage and what the existing electrical service can support for your equipment.",
  },
  {
    title: "Floor load capacity",
    body: "Slab thickness and load rating matter for racking, machinery and heavy storage. Have the building checked if the use is heavier than standard.",
  },
  {
    title: "Heating, sprinkler and roof",
    body: "Check heating capacity, sprinkler coverage and roof condition, and see who pays to replace major systems during the lease.",
  },
  {
    title: "Insulation and operating cost",
    body: "Ceiling insulation affects heating bills in Central New York winters. Ask for utility history where it is available.",
  },
  {
    title: "Parking and trailer staging",
    body: "Check employee parking, visitor spaces and whether trailers can be staged on site without blocking the court.",
  },
  {
    title: "Highway and Route 31 access",
    body: "Look at how quickly trucks reach Route 31, the interstate and your customers, and whether the road can handle your vehicle size.",
  },
  {
    title: "Zoning and allowed uses",
    body: "Confirm the building's zoning and certificate of occupancy allow your intended use, including outdoor storage or added office space.",
  },
  {
    title: "CAM reconciliations",
    body: "Ask for the history of common area maintenance charges and reconciliations so you can see how actual costs have tracked the estimates.",
  },
  {
    title: "Expansion and first right",
    body: "If you expect to grow, ask whether there is an expansion option or right of first refusal on adjacent space.",
  },
  {
    title: "Signage and holdover",
    body: "Confirm signage rights, exterior sign approval and what happens if you stay past the lease end, including holdover rent terms.",
  },
];

const TOWNS = [
  {
    name: "Brewerton",
    body: "Our home base, with the office at 5771 Miller Road, convenient for owners and tenants along the Route 31 corridor and Oneida Lake communities.",
  },
  {
    name: "Central Square",
    body: "A village center along Route 49 with quick reach to I-81, practical for local service businesses and small industrial users.",
  },
  {
    name: "Cicero",
    body: "Route 31 and I-81 access with a mix of highway commercial sites and local businesses serving a growing residential base.",
  },
  {
    name: "Clay",
    body: "The Route 31 corridor hosts larger industrial and flex buildings with access to I-81 and I-481 for distribution and trades.",
  },
  {
    name: "Liverpool",
    body: "Village commercial areas and Route 31 corridor sites with quick connections to I-90 and I-81 for regional shipping.",
  },
  {
    name: "Baldwinsville",
    body: "Village commercial space along the Seneca River plus outlying sites with room for shops, yards and light industrial uses.",
  },
  {
    name: "North Syracuse",
    body: "A Route 11 corridor next to I-81 and the airport district, useful for businesses that ship, drive or serve the north side.",
  },
  {
    name: "Syracuse",
    body: "City industrial districts with access to I-81 and I-690, suited to distribution, service businesses and older warehouse buildings.",
  },
];

const FAQS = [
  {
    q: "Do I need a broker to lease warehouse space?",
    a: "New York does not require you to use a broker to lease commercial space. A tenant representative works on your side of the search, the cost comparison and the negotiation, and is typically paid through the leasing commission built into the listing or under a separate written agreement. You should understand how that payment works before you tour.",
  },
  {
    q: "What does NNN mean and why does it matter?",
    a: "NNN means triple net: base rent plus the tenant's share of property taxes, insurance and common area maintenance. It matters because the headline rent is only part of what you pay, and the CAM and tax charges can move over the term. Always compare the full occupancy cost, not the base rent alone.",
  },
  {
    q: "Can you help if I only need a small shop unit?",
    a: "Yes. Small-bay and multi-tenant industrial units are part of what we cover, and they are often a better fit for a contractor or service business than a full building. Tell us the size, the use and whether you need drive-in or dock access, and we can look at what is available.",
  },
  {
    q: "Do you represent landlords as well as tenants?",
    a: "Yes. We represent tenants and buyers looking for space, and landlords with industrial buildings to lease or sell. When we run a leasing assignment for a landlord, our team handles the marketing, the prospective tenant review and the negotiations through to a signed lease.",
  },
];

const TITLES = [
  { t: "Tenants", icon: "ri-user-line", b: "Businesses that need warehouse, flex or light industrial space, whether relocating or adding a second location." },
  { t: "Owner-users and buyers", icon: "ri-building-2-line", b: "Companies ready to buy a building for their own use, with help on the search, financing questions and due diligence." },
  { t: "Landlords", icon: "ri-key-2-line", b: "Owners with industrial buildings to lease or sell who want the space marketed and negotiated by one local team." },
];

export default function IndustrialWarehousePage() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Commercial Services"
        title={
          <>
            Industrial and Warehouse Space
            <br />
            <span className="text-primary-500">in Central New York</span>
          </>
        }
        subtitle="Warehouse, flex and light industrial representation for tenants, buyers and landlords across Brewerton and Central New York."
        image={HERO_IMAGE}
      />

      {/* Intro */}
      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Industrial & warehouse
            </div>
            <div data-reveal className="rounded-[28px] bg-background-100 border border-background-200 p-6">
              <div className="font-heading font-extrabold text-3xl text-foreground-950">25+ years</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-foreground-500 font-label">
                Working Central New York
              </div>
              <div className="mt-5 pt-5 border-t border-background-200 text-sm text-foreground-700 leading-relaxed">
                Based at {CONTACT.addressLine1} in Brewerton, NY, with commercial and
                residential brokerage under one roof.
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p
              data-reveal
              className="font-heading font-semibold text-xl md:text-2xl leading-[1.45] tracking-[-0.015em] text-foreground-950"
            >
              Industrial and warehouse space in Central New York is handled by The Scripa
              Group from its office at 5771 Miller Road in Brewerton. The team represents
              tenants and buyers looking for warehouse, flex and light industrial space, and
              landlords with space to fill, across Brewerton, Clay, Cicero, Liverpool,
              Baldwinsville, North Syracuse and Syracuse. If you need a building for storage,
              distribution, a contractor shop or a growing service business, call{" "}
              <a
                href={CONTACT.phoneHref}
                className="font-semibold text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
              >
                {CONTACT.phoneDisplay}
              </a>{" "}
              with the size, the use and the timeline, and the team searches the market, runs
              the numbers and handles the negotiation.
            </p>
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/commercial-services"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground-950 hover:bg-primary-500 text-background-50 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
              >
                Commercial services
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/listings"
                className="group inline-flex items-center gap-2 rounded-full border border-background-300 hover:border-primary-400 text-foreground-950 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
              >
                Browse listings
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we cover */}
      <section className="bg-background-100 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              What we cover
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              Space matched to how the building gets used.
            </h2>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COVERAGE.map((c, i) => (
              <div
                key={c.title}
                data-reveal
                data-delay={(i % 3) * 0.06}
                className="rounded-[24px] bg-background-50 border border-background-200 p-6 card-lift"
              >
                <span className="w-11 h-11 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center">
                  <i className={`${c.icon} text-lg`} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading font-bold text-lg text-foreground-950 leading-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work for */}
      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Who we work for
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              One team.
              <br />
              Both sides of the table.
            </h2>
            <p data-reveal className="mt-6 text-foreground-700 leading-relaxed max-w-md">
              Whether you are leasing, buying or filling a building, one team runs the search,
              the numbers and the negotiation. You are not handed off between departments.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TITLES.map((t, i) => (
              <div
                key={t.t}
                data-reveal
                data-delay={i * 0.06}
                className="rounded-[24px] bg-background-100 border border-background-200 p-6"
              >
                <span className="w-9 h-9 rounded-full bg-foreground-950 text-background-50 flex items-center justify-center">
                  <i className={`${t.icon} text-sm`} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading font-bold text-lg text-foreground-950 leading-tight">
                  {t.t}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">{t.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the search works */}
      <section className="bg-foreground-950 text-background-50 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 grain-overlay opacity-15" aria-hidden="true" />
        <div className="relative px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-primary-400 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              How the search works
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02]"
            >
              Five steps from first call to keys.
            </h2>
          </div>

          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-5 gap-4">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                data-reveal
                data-delay={i * 0.05}
                className="rounded-[24px] bg-background-50/[0.06] border border-background-50/15 p-6"
              >
                <div className="font-heading font-extrabold text-4xl text-primary-400 tracking-[-0.04em]">
                  {s.n}
                </div>
                <h3 className="mt-4 font-heading font-bold text-lg leading-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-background-300 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to check */}
      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Before you sign
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              What to check before you sign.
            </h2>
            <p data-reveal className="mt-6 text-foreground-700 leading-relaxed max-w-xl">
              Industrial buildings hide their costs in the details. These are the items worth
              confirming on the tour and again in the lease.
            </p>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
            {CHECKLIST.map((item, i) => (
              <div key={item.title} data-reveal data-delay={(i % 2) * 0.04} className="flex gap-4">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                  <i className="ri-check-line text-sm" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground-950 leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-foreground-700 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="mt-12 rounded-[28px] bg-background-100 border border-background-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5"
          >
            <p className="text-sm md:text-base text-foreground-700 leading-relaxed max-w-2xl">
              Have an attorney review the lease, and have an engineer or building inspector
              look at the property before you commit. A broker can point out the issues, but
              those two reviews are what protect you.
            </p>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
            >
              Ask a question
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Towns */}
      <section className="bg-background-100 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Towns we work in
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              Local ground, town by town.
            </h2>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOWNS.map((town, i) => (
              <div
                key={town.name}
                data-reveal
                data-delay={(i % 4) * 0.05}
                className="rounded-[24px] bg-background-50 border border-background-200 p-6"
              >
                <div className="flex items-center gap-2">
                  <i className="ri-map-pin-2-line text-primary-500" aria-hidden="true" />
                  <h3 className="font-heading font-bold text-lg text-foreground-950">{town.name}</h3>
                </div>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">{town.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why The Scripa Group */}
      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Why The Scripa Group
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              Over 25 years of knowing this market.
            </h2>
            <p data-reveal className="mt-6 text-foreground-700 leading-relaxed max-w-md">
              Commercial and residential brokerage under one roof, with the One Team approach:
              every deal gets the whole bench, not one agent working alone.
            </p>
            <Link
              to="/commercial-services"
              data-reveal
              className="mt-7 inline-flex items-center gap-2 font-semibold text-sm text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
            >
              Explore our commercial services
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div
              data-reveal
              className="rounded-[28px] overflow-hidden bg-background-100 border border-background-200"
            >
              <div className="w-full h-56 sm:h-72">
                <img
                  src={HERO_IMAGE}
                  alt="Flex and industrial commercial building at 901 Route 31 in Clay, New York"
                  title="901 Route 31, Clay NY flex and industrial property - The Scripa Group"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="text-[10px] uppercase tracking-[0.24em] text-primary-500 font-label">
                  Recently closed
                </div>
                <h3 className="mt-2 font-heading font-bold text-2xl text-foreground-950 leading-tight">
                  901 Route 31, Clay, NY
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  About 18,000 square feet of flex and industrial space, closed in June 2026.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background-100 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Questions
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              Straight answers first.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-3">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={faq.q}
                    data-reveal
                    className="rounded-[24px] bg-background-50 border border-background-200 overflow-hidden"
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer"
                      >
                        <span className="font-heading font-bold text-base md:text-lg text-foreground-950 leading-snug">
                          {faq.q}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-background-100 border border-background-200 text-foreground-950 flex items-center justify-center shrink-0">
                          <i
                            className={isOpen ? "ri-subtract-line" : "ri-add-line"}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`faq-panel-${i}`} className="px-6 pb-6">
                        <p className="text-sm md:text-base text-foreground-700 leading-relaxed max-w-2xl">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA with contact details */}
      <section className="bg-background-50 pt-20 md:pt-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div
            data-reveal
            className="rounded-[28px] bg-background-100 border border-background-200 p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-7">
              <h2 className="font-heading font-extrabold text-2xl md:text-4xl tracking-[-0.03em] leading-[1.05] text-foreground-950">
                Ready to talk about a building?
              </h2>
              <p className="mt-4 text-foreground-700 leading-relaxed max-w-xl">
                Call the office or send an email with the size, the use and your timeline.
                We will tell you what is realistic and what to look at first.
              </p>
            </div>
            <div className="md:col-span-5 space-y-3">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center justify-between gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm md:text-base px-6 py-4 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <i className="ri-phone-fill text-lg" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </span>
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center justify-between gap-3 rounded-full border border-background-300 hover:border-primary-400 bg-background-50 text-foreground-950 font-semibold text-sm md:text-base px-6 py-4 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <i className="ri-mail-line text-lg" aria-hidden="true" />
                  <span className="truncate">{CONTACT.email}</span>
                </span>
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </a>
              <p className="text-xs text-foreground-600 pt-1">
                {CONTACT.addressLine1}, {CONTACT.addressLine2}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand variant="red" />
    </div>
  );
}