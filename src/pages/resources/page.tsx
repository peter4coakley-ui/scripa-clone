import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import ResourceCard from "./components/ResourceCard";
import { CONTACT, RESOURCE_LINKS } from "@/mocks/site";

const GROUPS = ["Buy & Sell", "Live Local", "Watch"] as const;

const GROUP_NOTES: Record<string, string> = {
  "Buy & Sell":
    "The paperwork, the numbers, the order of events. Read before you list or offer.",
  "Live Local":
    "Where the streets, schools and commutes actually land. Start with the map.",
  Watch:
    "Property tours and market reads, filmed on site. Better than a slideshow.",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ResourcesPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Resources | The Scripa Group, Brewerton NY";
  }, []);

  const contact = RESOURCE_LINKS.find((item) => item.group === "Talk");

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Everything you need
            <br />
            <span className="text-primary-500">in one place.</span>
          </>
        }
        subtitle="Guides, neighborhood intel and films. The same short list you will find in the footer, now with room to breathe."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp"
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {GROUPS.map((group) => (
            <a
              key={group}
              href={`#${slugify(group)}`}
              className="inline-flex items-center gap-2 rounded-full border border-background-50/25 hover:border-background-50/70 hover:bg-background-50 hover:text-foreground-950 px-5 py-2.5 text-[12px] font-medium tracking-tight transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
              {group}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 flex flex-col gap-20 md:gap-24">
          {GROUPS.map((group, groupIndex) => {
            const items = RESOURCE_LINKS.filter((item) => item.group === group);

            return (
              <div key={group} id={slugify(group)} className="scroll-mt-28">
                <div
                  data-reveal
                  className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-9"
                >
                  <div>
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-4">
                      <span className="tabular-nums">0{groupIndex + 1}</span>
                      <span className="w-8 h-px bg-foreground-300" />
                      {items.length}{" "}
                      {items.length === 1 ? "resource" : "resources"}
                    </div>
                    <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
                      {group}
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm md:text-base text-foreground-600 leading-relaxed md:text-right">
                    {GROUP_NOTES[group]}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((item, i) => (
                    <ResourceCard
                      key={item.to}
                      label={item.label}
                      to={item.to}
                      icon={item.icon}
                      description={item.description}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {contact && (
        <section className="bg-background-50 pb-20 md:pb-28">
          <div className="px-6 md:px-10 lg:px-14">
            <div
              data-reveal
              className="relative overflow-hidden rounded-[32px] bg-foreground-950 text-background-50 px-7 py-10 md:px-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
              <div className="relative lg:col-span-7">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-background-200 font-label mb-5">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  Still need something
                </div>
                <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02]">
                  Can&rsquo;t find it here? Just ask.
                </h2>
                <p className="mt-5 max-w-lg text-background-200 leading-relaxed">
                  {contact.description}
                </p>
              </div>
              <div className="relative lg:col-span-5 flex flex-col gap-3">
                <a
                  href={CONTACT.phoneHref}
                  data-magnetic
                  className="magnetic group inline-flex items-center justify-between gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold px-6 py-4 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <i className="ri-phone-fill text-lg" />
                    {CONTACT.phoneDisplay}
                  </span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  to={contact.to}
                  className="group inline-flex items-center justify-between gap-3 rounded-full border border-background-50/35 hover:bg-background-50 hover:text-foreground-950 font-semibold px-6 py-4 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <i className="ri-mail-line text-lg" />
                    Send a message
                  </span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <CTABand
        variant="red"
        eyebrow="Local knowledge"
        title="Twenty five years in this market."
      />
    </div>
  );
}
