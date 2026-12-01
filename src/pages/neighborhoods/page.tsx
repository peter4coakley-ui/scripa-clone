import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import NeighborhoodMap from "@/components/feature/NeighborhoodMap";
import useScrollReveal from "@/hooks/useScrollReveal";
import { NEIGHBORHOODS } from "@/mocks/neighborhoods";

export default function NeighborhoodsPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Neighborhoods | Central New York, The Scripa Group";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Neighborhoods"
        title={
          <>
            Know the area
            <br />
            <span className="text-primary-500">before you commit.</span>
          </>
        }
        subtitle="A quick look at the communities we work in most, from Brewerton out through Syracuse."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Explore the map
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              Where we work
            </h2>
            <p className="mt-4 text-foreground-700 leading-relaxed">
              Tap an area to recenter the map. Every market has its own rhythm.
              Call us for the block by block detail.
            </p>
          </div>

          <NeighborhoodMap />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NEIGHBORHOODS.map((a, i) => (
              <div
                key={a.name}
                data-reveal
                data-delay={(i % 4) * 0.06}
                data-cursor-label="Explore"
                className="rounded-[28px] bg-background-100 border border-background-200 p-7 card-lift"
              >
                <span className="w-11 h-11 rounded-2xl bg-primary-500 text-background-50 flex items-center justify-center">
                  <i className="ri-map-pin-2-line text-lg" />
                </span>
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950">
                  {a.name}
                </h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed">
                  {a.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        variant="red"
        eyebrow="Local insight"
        title="Ask us about a specific street."
      />
    </div>
  );
}
