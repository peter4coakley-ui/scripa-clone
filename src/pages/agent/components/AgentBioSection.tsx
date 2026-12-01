import type { TeamMember } from "@/mocks/team";
import { TEAM_BIO_PLACEHOLDER } from "@/mocks/team";
import { CONTACT } from "@/mocks/site";

interface AgentBioSectionProps {
  member: TeamMember;
}

function DetailRow({
  label,
  value,
  href,
  placeholder = "Coming Soon",
}: {
  label: string;
  value: string;
  href?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 py-4">
      <dt className="text-[11px] uppercase tracking-[0.2em] text-background-200/70 font-label shrink-0 pt-0.5">
        {label}
      </dt>
      <dd className="text-sm text-right">
        {value ? (
          href ? (
            <a
              href={href}
              className="font-semibold text-background-50 hover:text-primary-400 transition-colors cursor-pointer break-all"
            >
              {value}
            </a>
          ) : (
            <span className="font-semibold text-background-50">{value}</span>
          )
        ) : (
          <span className="text-background-200/50 italic">{placeholder}</span>
        )}
      </dd>
    </div>
  );
}

export default function AgentBioSection({ member }: AgentBioSectionProps) {
  const first = member.name.split(" ")[0];

  return (
    <section className="bg-background-50 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <div
            data-reveal
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            About {first}
          </div>
          <h2
            data-reveal
            className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
          >
            Get to know
            <br />
            <span className="text-primary-500">{first}.</span>
          </h2>

          <div
            data-reveal
            className="mt-8 rounded-[28px] border border-dashed border-background-300 bg-background-100 p-7 md:p-8"
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label mb-4">
              <i className="ri-file-text-line text-base" />
              Biography
            </div>
            <p className="text-foreground-700 leading-relaxed">
              {member.bio || TEAM_BIO_PLACEHOLDER}
            </p>
          </div>

          {member.hideFocusAreas ? null : (
            <div
              data-reveal
              className="mt-5 rounded-[28px] bg-secondary-100/70 border border-secondary-200 p-7 md:p-8"
            >
              <div className="text-[11px] uppercase tracking-[0.22em] text-secondary-900 font-label mb-4">
                Focus areas
              </div>
              {member.focus.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {member.focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-background-50 border border-secondary-200 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-secondary-900 font-label"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-foreground-700 leading-relaxed">
                  Specialties and focus areas will be added here.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div
            data-reveal
            className="lg:sticky lg:top-28 rounded-[32px] bg-foreground-950 text-background-50 p-7 md:p-8 overflow-hidden relative"
          >
            <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-primary-400 font-label">
                    Contact
                  </div>
                  <h3 className="mt-2 font-heading font-bold text-2xl leading-tight">
                    {member.name}
                  </h3>
                </div>
                <span className="w-14 h-14 rounded-2xl bg-background-50/10 border border-background-50/15 flex items-center justify-center font-heading font-extrabold text-lg shrink-0">
                  {member.initials}
                </span>
              </div>

              <dl className="mt-6 divide-y divide-background-50/10">
                <DetailRow label="Role" value={member.role} />
                {member.hideDirectLineRow ? null : (
                  <DetailRow
                    label="Direct line"
                    value={member.phoneDisplay}
                    href={member.phoneHref}
                  />
                )}
                <DetailRow
                  label="Email"
                  value={member.email}
                  href={member.email ? `mailto:${member.email}` : undefined}
                />
                {member.hideServiceAreasRow ? null : (
                  <DetailRow
                    label="Service areas"
                    value={member.serviceAreas.join(", ")}
                  />
                )}
                {member.hideLicenseRow ? null : (
                  <DetailRow label="License #" value={member.license} />
                )}
              </dl>

              <div className="mt-7">
                <div className="text-[11px] uppercase tracking-[0.22em] text-background-200/70 font-label mb-3">
                  Follow
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {member.socials.map((s) => {
                    const cls =
                      "w-10 h-10 rounded-full border flex items-center justify-center text-sm";
                    return s.href ? (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        className={`${cls} border-background-50/25 text-background-100 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 cursor-pointer transition-all`}
                      >
                        <i className={s.icon} />
                      </a>
                    ) : (
                      <span
                        key={s.label}
                        title={`${s.label} link coming soon`}
                        aria-label={`${s.label} link coming soon`}
                        className={`${cls} border-dashed border-background-50/20 text-background-50/35`}
                      >
                        <i className={s.icon} />
                      </span>
                    );
                  })}
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-background-200/50 font-label">
                  Profile links coming soon
                </p>
              </div>

              <a
                href={CONTACT.phoneHref}
                className="mt-7 group inline-flex w-full items-center justify-between gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-4 whitespace-nowrap cursor-pointer transition-all"
              >
                <span className="flex items-center gap-2">
                  <i className="ri-phone-fill" />
                  Call {CONTACT.phoneDisplay}
                </span>
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
