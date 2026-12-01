import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { TESTIMONIALS } from "@/mocks/testimonials";

export default function ReviewsPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Client Reviews | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Reviews"
        title={
          <>
            What clients say
            <br />
            <span className="text-primary-500">after the keys turn.</span>
          </>
        }
        subtitle="Business owners and families across Central New York, in their own words."
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              data-reveal
              data-delay={(i % 2) * 0.08}
              className="rounded-[28px] bg-background-100 border border-background-200 p-7 md:p-9 card-lift"
            >
              <i className="ri-double-quotes-l text-4xl text-primary-500" />
              <p className="mt-4 font-heading font-medium text-lg md:text-xl leading-[1.35] text-foreground-950 tracking-[-0.01em]">
                {t.quote}
              </p>
              <div className="mt-7 pt-5 border-t border-background-300 flex items-end justify-between gap-4">
                <div>
                  <div className="font-heading font-bold text-foreground-950">
                    {t.name}
                  </div>
                  <div className="text-sm text-foreground-600">{t.role}</div>
                </div>
                <div className="flex items-center gap-1 text-primary-500 shrink-0">
                  {[0, 1, 2, 3, 4].map((k) => (
                    <i key={k} className="ri-star-fill text-sm" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABand
        variant="red"
        eyebrow="Your turn"
        title="Ready to be the next success story?"
      />
    </div>
  );
}
