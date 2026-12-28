import { useEffect } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import CTABand from "@/components/feature/CTABand";
import ArticleShell, { ArticleSection } from "@/pages/news/components/ArticleShell";
import ArticleBody from "./ArticleBody";

const PUBLISHED_ISO = "2026-12-04";
const PUBLISHED_LABEL = "December 4, 2026";
const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp";

const SECTIONS: ArticleSection[] = [
  { id: "the-numbers", label: "The numbers a buyer examines first" },
  { id: "preparing", label: "Preparing the property and paperwork" },
  { id: "pricing", label: "Pricing for the commercial market" },
  { id: "marketing", label: "Marketing to the right buyer pool" },
  { id: "after-offer", label: "What happens after an offer" },
  { id: "before-listing", label: "What to settle before listing" },
  { id: "local", label: "Where a local broker adds value" },
  { id: "next-step", label: "The useful first conversation" },
];

export default function SellingCommercialPropertyCentralNewYorkPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Selling Commercial Property in Central New York | The Scripa Group";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div ref={ref}>
      <ArticleShell
        category="Commercial"
        title={
          <>
            Selling a Commercial Property in Central New York:
            <span className="text-primary-500"> What to Expect</span>
          </>
        }
        summary="How a commercial building is valued, prepared and taken to market in this region, and what an owner should have in order before a buyer starts asking."
        image={HERO_IMAGE}
        imageAlt="Commercial building exterior represented by The Scripa Group in Central New York."
        imageTitle="Commercial property for sale in Central New York"
        publishedLabel={PUBLISHED_LABEL}
        publishedIso={PUBLISHED_ISO}
        sections={SECTIONS}
      >
        <div data-reveal>
          <ArticleBody />
        </div>
      </ArticleShell>

      <CTABand
        variant="red"
        eyebrow="Thinking about selling"
        title="Start with the rent roll."
        subtitle="Tell us what you own and we will walk you through what a commercial buyer looks for first."
      />
    </div>
  );
}