import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import TeamGrid from "@/components/feature/TeamGrid";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";

export default function TeamPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Team | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Team"
        title={
          <>
            Together, Everyone
            <br />
            <span className="text-primary-500">Achieves More.</span>
          </>
        }
        subtitle="One team, one point of contact, from the first walkthrough to the closing table."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/aa0bbf3d-88b7-455f-a054-29f3609d0126_compressed_advisory-1-scaled.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              The people behind the deals.
            </h2>
            <p className="mt-4 text-foreground-700 leading-relaxed">
              Tap any team member to open their full profile with contact
              details, bio, social links, and their current listings.
            </p>
          </div>
          <TeamGrid showBio={false} />
        </div>
      </section>

      <CTABand
        variant="dark"
        eyebrow="Join us"
        title="Want to build with this team?"
      />
    </div>
  );
}
