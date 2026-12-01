import { useEffect } from "react";
import GuideLayout from "@/components/feature/GuideLayout";

const STEPS = [
  {
    title: "Pricing strategy",
    body: "Real numbers from real comps, not a wish. The right price brings the right buyers.",
  },
  {
    title: "Prep and presentation",
    body: "Small fixes that move the needle before a single photo is taken.",
  },
  {
    title: "Photography and marketing",
    body: "Show it well and put it in front of the buyers most likely to move.",
  },
  {
    title: "Showings and feedback",
    body: "We keep you posted on what buyers are actually saying after they walk through.",
  },
  {
    title: "Offers and negotiation",
    body: "Price matters, and so do terms, timelines, and contingencies.",
  },
  {
    title: "Closing",
    body: "We keep the schedule tight and everyone on the same page through closing.",
  },
];

export default function SellerGuidePage() {
  useEffect(() => {
    document.title = "Seller Guide | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <GuideLayout
      eyebrow="Seller Guide"
      title={
        <>
          Selling right,
          <br />
          <span className="text-primary-500">not just listed.</span>
        </>
      }
      subtitle="Pricing, presentation, and negotiation handled by a team that has done it through every kind of market."
      introTitle="Six steps to a stronger sale."
      intro="A listing is easy. A sale is the work. Here is how we get from one to the other."
      steps={STEPS}
    />
  );
}
