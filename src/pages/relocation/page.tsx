import { useEffect } from "react";
import GuideLayout from "@/components/feature/GuideLayout";

const STEPS = [
  {
    title: "Start with a call",
    body: "Tell us what you need and when you need to be here. We build the timeline around you.",
  },
  {
    title: "Market overview",
    body: "Neighborhoods, commute, and where your budget lands before you start driving.",
  },
  {
    title: "Shortlist",
    body: "We narrow the list so your trip is focused, not exhausting.",
  },
  {
    title: "Tour day",
    body: "Showings stacked back to back so one visit does the work of three.",
  },
  {
    title: "If the business moves too",
    body: "We run the commercial search and the residential search in parallel.",
  },
  {
    title: "Settle in",
    body: "Local contacts and practical answers to get you up and running fast.",
  },
];

export default function RelocationPage() {
  useEffect(() => {
    document.title = "Relocation to Syracuse | The Scripa Group";
  }, []);

  return (
    <GuideLayout
      eyebrow="Relocation"
      title={
        <>
          Relocating to
          <br />
          <span className="text-primary-500">Syracuse.</span>
        </>
      }
      subtitle="Moving a family, a business, or both into Central New York. We make one trip count."
      image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp"
      introTitle="One team for the whole move."
      intro="Relocation is two projects wearing one coat: where you live and where you work. We handle both sides so nothing gets lost between them."
      steps={STEPS}
    />
  );
}
