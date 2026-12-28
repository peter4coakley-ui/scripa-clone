import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";

const ARTICLES = [
  {
    to: "/news/property-management-central-new-york",
    tag: "Property Management",
    date: "December 19, 2026",
    title: "Property Management in Central New York: What Owners Should Know Before Hiring",
    body: "The six duties a manager actually takes on, the records to bring to the first meeting, and the questions worth asking before anyone signs.",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3e025a8d-ae88-4110-beb4-a530eaabcd1d_compressed_image-3.webp",
    imageAlt:
      "Managed residential property represented by The Scripa Group in Central New York.",
    imageTitle: "Property management in Central New York",
  },
  {
    to: "/news/selling-commercial-property-central-new-york",
    tag: "Commercial",
    date: "December 4, 2026",
    title: "Selling a Commercial Property in Central New York: What to Expect",
    body: "How a building is valued on income and leases, what buyers examine in diligence, and what an owner should have in order before the listing goes public.",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp",
    imageAlt:
      "Commercial building exterior represented by The Scripa Group in Central New York.",
    imageTitle: "Selling a commercial property in Central New York",
  },
  {
    to: "/news/buying-commercial-land-central-new-york",
    tag: "Commercial",
    date: "December 26, 2026",
    title: "Buying Commercial Land in Central New York: What to Check",
    body: "Zoning, municipal review, utility capacity, site access and the diligence period, in the order they should be settled before a parcel is purchased.",
    image:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp",
    imageAlt:
      "Commercial property represented by The Scripa Group in Central New York.",
    imageTitle: "Commercial land in Central New York",
  },
];

const POSTS = [
  { tag: "Market notes", title: "Story coming soon", body: "Local market updates from the team." },
  { tag: "Commercial", title: "Story coming soon", body: "What we are seeing in industrial and retail." },
  { tag: "Relocation", title: "Story coming soon", body: "Guides for owners moving into Central New York." },
];

export default function NewsPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Scripa News | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Scripa News"
        title={
          <>
            News, notes, and
            <br />
            <span className="text-primary-500">market updates.</span>
          </>
        }
        subtitle="Notes from the desk on how deals actually move, from selling a commercial building in Central New York to what to ask before hiring a property manager."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/a5eb8dcf-7f49-4ea0-bc09-ced1e0d78363_compressed_fixed-1-2048x1152-1-480x276-1.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              Latest from the team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTICLES.map((a, i) => (
              <Link
                key={a.to}
                to={a.to}
                data-reveal
                data-delay={(i % 3) * 0.08}
                className="group flex flex-col rounded-[28px] overflow-hidden bg-background-100 border border-background-200 card-lift"
              >
                <div className="relative h-[220px] sm:h-[260px] bg-background-200 media-zoom overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.imageAlt}
                    title={a.imageTitle}
                    width={1200}
                    height={900}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary-500 text-background-50 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] font-label">
                      {a.tag}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                      {a.date}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading font-extrabold text-xl md:text-2xl tracking-[-0.03em] text-foreground-950 leading-[1.15]">
                    {a.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
                    {a.body}
                  </p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-primary-600">
                    Read the article
                    <i
                      className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {POSTS.map((p, i) => (
              <article
                key={`${p.tag}-${i}`}
                data-reveal
                data-delay={(i % 3) * 0.08}
                className="rounded-[28px] bg-background-100 border border-background-200 p-7 card-lift"
              >
                <span className="rounded-full bg-background-50 border border-background-300 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-foreground-600 font-label">
                  {p.tag}
                </span>
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950">{p.title}</h3>
                <p className="mt-3 text-sm text-foreground-600 leading-relaxed">{p.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-foreground-500">
                  Coming soon
                  <i className="ri-time-line" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand variant="red" eyebrow="Stay current" title="Want the market read right now?" />
    </div>
  );
}