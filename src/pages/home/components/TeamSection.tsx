import { Link } from "react-router-dom";
import useScrollReveal from "@/hooks/useScrollReveal";
import TeamGrid from "@/components/feature/TeamGrid";

export default function TeamSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="team" ref={ref} className="bg-background-100 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              The team
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              One team.
              <br />
              <span className="text-accent-500">Every deal.</span>
            </h2>
          </div>
          <div data-reveal>
            <Link
              to="/team"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              Meet everyone
              <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
                <i className="ri-arrow-right-line" />
              </span>
            </Link>
          </div>
        </div>

        <TeamGrid />
      </div>
    </section>
  );
}
