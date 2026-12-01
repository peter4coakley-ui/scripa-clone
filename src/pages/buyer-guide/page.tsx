import { useEffect } from "react";
import GuideLayout from "@/components/feature/GuideLayout";

const STEPS = [
  {
    title: "Get pre-approved",
    body: "Know your number before you fall for a listing. It also makes your offer stronger.",
  },
  {
    title: "Define the search",
    body: "Location, size, and the must haves. We map it out together so we stay on target.",
  },
  {
    title: "Tour with a plan",
    body: "We look at what matters. Roof, mechanicals, and whether the numbers actually work.",
  },
  {
    title: "Make the offer",
    body: "Priced right and negotiated hard, with terms that protect you.",
  },
  {
    title: "Inspection and due diligence",
    body: "We line up the inspections and read every report with you.",
  },
  {
    title: "Close",
    body: "Paperwork, timeline, and keys. We keep everyone moving to the same date.",
  },
];

export default function BuyerGuidePage() {
  useEffect(() => {
    document.title = "Buyer Guide | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <GuideLayout
      eyebrow="Buyer Guide"
      title={
        <>
          Buying a home,
          <br />
          <span className="text-primary-500">step by step.</span>
        </>
      }
      subtitle="A clear path from first conversation to keys in hand. No guessing, no surprises."
      introTitle="Six steps, no mystery."
      intro="Most of the stress in a purchase comes from not knowing what happens next. Here is exactly what happens next."
      steps={STEPS}
    />
  );
}
