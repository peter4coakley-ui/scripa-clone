import { Link } from "react-router-dom";
import { TEAM, TEAM_BIO_PLACEHOLDER } from "@/mocks/team";

interface TeamGridProps {
  showBio?: boolean;
}

export default function TeamGrid({ showBio = true }: TeamGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
      {TEAM.map((m, i) => (
        <Link
          key={m.slug}
          to={`/team/${m.slug}`}
          data-reveal
          data-delay={(i % 4) * 0.06}
          data-cursor-label="View"
          className="card-lift group rounded-[28px] overflow-hidden bg-background-50 border border-background-200 cursor-pointer block"
        >
          <div className="relative aspect-[4/5] w-full bg-background-200 flex items-center justify-center overflow-hidden">
            {m.photo ? (
              <img
                src={m.photo}
                alt={`${m.name}, ${m.role} at The Scripa Group`}
                title={`${m.name} real estate agent Central New York`}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            ) : (
              <>
                <span className="font-heading font-extrabold text-4xl md:text-5xl text-foreground-300 select-none">
                  {m.initials}
                </span>
                <span className="absolute bottom-3 left-3 rounded-full bg-background-50/95 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-foreground-600 font-label">
                  Photo coming soon
                </span>
              </>
            )}
            <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background-50/95 flex items-center justify-center text-foreground-700 group-hover:bg-primary-500 group-hover:text-background-50 transition-all">
              <i className="ri-arrow-right-up-line" />
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <h3 className="font-heading font-bold text-sm leading-tight text-foreground-950 sm:text-base">
              {m.name}
            </h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-primary-500 font-label sm:text-[11px] sm:tracking-[0.18em]">
              {m.role}
            </p>
            {showBio ? (
              <p className="mt-3 hidden text-sm text-foreground-600 leading-relaxed sm:block">
                {TEAM_BIO_PLACEHOLDER}
              </p>
            ) : null}
            <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-foreground-950 font-label group-hover:text-primary-500 transition-colors sm:mt-4 sm:text-[11px] sm:tracking-[0.18em]">
              View profile
              <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}