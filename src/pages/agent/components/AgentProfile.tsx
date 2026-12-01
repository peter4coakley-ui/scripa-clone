import { useEffect } from "react";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import type { TeamMember } from "@/mocks/team";
import { LISTINGS } from "@/mocks/listings";
import AgentHero from "@/pages/agent/components/AgentHero";
import AgentBioSection from "@/pages/agent/components/AgentBioSection";
import AgentListingsSection from "@/pages/agent/components/AgentListingsSection";
import AgentTeamStrip from "@/pages/agent/components/AgentTeamStrip";

interface AgentProfileProps {
  member: TeamMember;
}

export default function AgentProfile({ member }: AgentProfileProps) {
  const ref = useScrollReveal<HTMLDivElement>();
  const first = member.name.split(" ")[0];

  useEffect(() => {
    document.title = `${member.name} | The Scripa Group Team`;
  }, [member.name]);

  return (
    <div ref={ref}>
      <AgentHero member={member} />
      <AgentBioSection member={member} />
      {member.hideListings ? null : (
        <AgentListingsSection member={member} items={LISTINGS} />
      )}
      <AgentTeamStrip currentSlug={member.slug} />
      {member.hideCtaBand ? null : (
        <CTABand
          variant="dark"
          eyebrow="Contact"
          title={`Let's work with ${first}.`}
          subtitle={
            member.ctaSubtitle ??
            `Reach out and ${first} will help you with buying, selling, leasing, or managing property across Central New York.`
          }
        />
      )}
    </div>
  );
}
