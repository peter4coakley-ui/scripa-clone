import { useEffect } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import CTABand from "@/components/feature/CTABand";
import ArticleShell, { ArticleSection } from "@/pages/news/components/ArticleShell";
import ArticleBody from "./ArticleBody";

const PUBLISHED_ISO = "2026-12-19";
const PUBLISHED_LABEL = "December 19, 2026";
const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3e025a8d-ae88-4110-beb4-a530eaabcd1d_compressed_image-3.webp";

const SECTIONS: ArticleSection[] = [
  { id: "what-management-covers", label: "What management actually covers" },
  { id: "self-manage-or-hire", label: "Self-managing or hiring" },
  { id: "before-first-call", label: "What to have ready" },
  { id: "questions-to-ask", label: "Questions before you sign" },
  { id: "local-considerations", label: "Local considerations" },
  { id: "handover", label: "What the handover looks like" },
  { id: "next-step", label: "The useful first conversation" },
];

export default function PropertyManagementCentralNewYorkPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Property Management in Central New York: What to Ask";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div ref={ref}>
      <ArticleShell
        category="Property Management"
        title={
          <>
            Property Management in Central New York:
            <span className="text-primary-500"> What Owners Should Know Before Hiring</span>
          </>
        }
        summary="The six duties a manager is actually taking on, the records to bring to the first meeting, and the questions worth asking before anyone signs."
        image={HERO_IMAGE}
        imageAlt="Managed residential property represented by The Scripa Group in Central New York."
        imageTitle="Property management in Central New York"
        publishedLabel={PUBLISHED_LABEL}
        publishedIso={PUBLISHED_ISO}
        sections={SECTIONS}
        railEyebrow="Managing a building"
        railNote="Bring the rent roll and the operating statements you have, even if the set is incomplete, and we can talk about the building itself."
      >
        <div data-reveal>
          <ArticleBody />
        </div>
      </ArticleShell>

      <CTABand
        variant="red"
        eyebrow="Thinking about a manager"
        title="Start with the rent roll."
        subtitle="Tell us what you own and we will walk through what a manager takes off your desk, month by month."
      />
    </div>
  );
}