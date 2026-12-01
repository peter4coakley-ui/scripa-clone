import { useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { TEAM } from "@/mocks/team";
import AgentProfile from "@/pages/agent/components/AgentProfile";

export default function AgentPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = TEAM.find((m) => m.slug === slug);

  if (!member) {
    return <NotFound />;
  }

  return <AgentProfile key={member.slug} member={member} />;
}
