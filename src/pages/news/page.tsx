import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";

const POSTS = [
  {
    tag: "Market notes",
    title: "Story coming soon",
    body: "Local market updates from the team.",
  },
  {
    tag: "Commercial",
    title: "Story coming soon",
    body: "What we are seeing in industrial and retail.",
  },
  {
    tag: "Relocation",
    title: "Story coming soon",
    body: "Guides for owners moving into Central New York.",
  },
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
        subtitle="We are publishing our first stories here soon. In the meantime, call for the latest on the market."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/a5eb8dcf-7f49-4ea0-bc09-ced1e0d78363_compressed_fixed-1-2048x1152-1-480x276-1.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              Latest from the team
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-foreground-600 leading-relaxed">
                  {p.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-foreground-500">
                  Coming soon
                  <i className="ri-time-line" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        variant="red"
        eyebrow="Stay current"
        title="Want the market read right now?"
      />
    </div>
  );
}
