import { Link } from "react-router-dom";
import { TEAM } from "@/mocks/team";

interface AgentTeamStripProps {
  currentSlug: string;
}

export default function AgentTeamStrip({ currentSlug }: AgentTeamStripProps) {
  const others = TEAM.filter((m) => m.slug !== currentSlug);

  return (
    <section className="bg-background-50 py-16 md:py-20">
      <div className="px-6 md:px-10 lg:px-14">
        <div
          data-reveal
          className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary-500" />
          The rest of the team
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {others.map((m, i) => (
            <Link
              key={m.slug}
              to={`/team/${m.slug}`}
              data-reveal
              data-delay={(i % 4) * 0.06}
              data-cursor-label="View"
              className="card-lift group rounded-[24px] bg-background-50 border border-background-200 p-5 cursor-pointer block"
            >
              <div className="flex items-center justify-between">
                <span className="w-14 h-14 rounded-2xl bg-background-200 flex items-center justify-center font-heading font-extrabold text-lg text-foreground-500">
                  {m.initials}
                </span>
                <span className="w-9 h-9 rounded-full border border-background-300 flex items-center justify-center text-foreground-700 group-hover:bg-primary-500 group-hover:text-background-50 group-hover:border-primary-500 transition-all">
                  <i className="ri-arrow-right-up-line" />
                </span>
              </div>
              <h3 className="mt-4 font-heading font-bold text-base text-foreground-950 leading-tight">
                {m.name}
              </h3>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-primary-500 font-label">
                {m.role}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
