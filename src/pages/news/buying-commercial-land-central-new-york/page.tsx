import { useEffect } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import CTABand from "@/components/feature/CTABand";
import ArticleShell, { ArticleSection } from "@/pages/news/components/ArticleShell";
import ArticleBody from "./ArticleBody";

const PUBLISHED_ISO = "2026-12-26";
const PUBLISHED_LABEL = "December 26, 2026";
const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp";

const SECTIONS: ArticleSection[] = [
  { id: "zoning-district", label: "Start with the zoning district" },
  { id: "municipal-review", label: "How municipal review runs" },
  { id: "utilities", label: "Utilities and capacity" },
  { id: "access", label: "Access and traffic" },
  { id: "water-wetlands", label: "Water, wetlands and floodplain" },
  { id: "highest-best-use", label: "Testing the highest and best use" },
  { id: "contract", label: "The contract and diligence" },
  { id: "team", label: "When to bring in a team" },
  { id: "next-step", label: "The useful first conversation" },
];

export default function BuyingCommercialLandCentralNewYorkPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Buying Commercial Land in Central New York: What to Check";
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
            Buying Commercial Land in Central New York:
            <span className="text-primary-500"> What to Check</span>
          </>
        }
        summary="Zoning, municipal review, utility capacity, access and the diligence period, in the order they should be settled before a parcel is purchased."
        image={HERO_IMAGE}
        imageAlt="Commercial property represented by The Scripa Group in Central New York."
        imageTitle="Commercial land for sale in Central New York"
        publishedLabel={PUBLISHED_LABEL}
        publishedIso={PUBLISHED_ISO}
        sections={SECTIONS}
        railEyebrow="Buying a site"
        railNote="Send the parcel address or tax map number and the use you have in mind, and we can tell you what the district allows and where the next step is."
      >
        <div data-reveal>
          <ArticleBody />
        </div>
      </ArticleShell>

      <CTABand
        variant="red"
        eyebrow="Before you make an offer"
        title="Start with the parcel."
        subtitle="Tell us where the site is and what you intend to build or operate, and we will walk through zoning, access and utilities before you commit."
      />
    </div>
  );
}