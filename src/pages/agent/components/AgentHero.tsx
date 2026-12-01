import { Link } from "react-router-dom";
import type { TeamMember } from "@/mocks/team";
import { CONTACT } from "@/mocks/site";

interface AgentHeroProps {
  member: TeamMember;
}

export default function AgentHero({ member }: AgentHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-foreground-950 text-background-50">
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14 pt-32 md:pt-40 pb-16 md:pb-24">
        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-background-200 hover:text-primary-400 font-label cursor-pointer transition-colors"
        >
          <i className="ri-arrow-left-line" />
          Back to team
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-background-200 font-label mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              {member.role}
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[0.98]">
              {member.name}
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-background-200 leading-relaxed">
              {member.tagline ||
                "Residential Real Estate Across Central New York"}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.phoneHref}
                data-magnetic
                className="magnetic group inline-flex items-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
              >
                <i className="ri-phone-fill text-base" />
                Call the office
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
              </a>

              {member.phoneHref ? (
                <a
                  href={member.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-background-50/35 hover:bg-background-50 hover:text-foreground-950 font-medium text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
                >
                  <i className="ri-smartphone-line" />
                  Direct: {member.phoneDisplay}
                </a>
              ) : member.hidePhonePlaceholder ? null : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-background-50/30 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-background-200/90 font-label whitespace-nowrap">
                  <i className="ri-smartphone-line text-sm" />
                  Direct line coming soon
                </span>
              )}

              {member.email ? (
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-background-50/35 hover:bg-background-50 hover:text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
                >
                  <i className="ri-mail-line" />
                  {member.email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-background-50/30 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-background-200/90 font-label md:font-medium whitespace-nowrap">
                  <i className="ri-mail-line text-sm" />
                  Email coming soon
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full max-w-sm lg:ml-auto aspect-[4/5] rounded-[32px] overflow-hidden border border-background-50/15 bg-background-50/[0.06] flex items-center justify-center">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={`${member.name}, ${member.role} at The Scripa Group`}
                  title={`${member.name} real estate agent Central New York`}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              ) : (
                <>
                  <span className="font-heading font-extrabold text-6xl md:text-7xl text-background-50/25 select-none">
                    {member.initials}
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-background-50/95 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-foreground-600 font-label">
                    Photo coming soon
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
