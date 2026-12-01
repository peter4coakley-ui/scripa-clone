import { Link } from "react-router-dom";
import useScrollReveal from "@/hooks/useScrollReveal";

const ADVISORY_IMAGE =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/aa0bbf3d-88b7-455f-a054-29f3609d0126_compressed_advisory-1-scaled.webp";

export default function AboutTeaser() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="bg-background-50 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <div
            data-reveal
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            The founder
          </div>
          <h2
            data-reveal
            className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1] text-foreground-950"
          >
            Joe Scripa
          </h2>
          <p
            data-reveal
            className="mt-6 text-lg md:text-xl text-foreground-700 leading-relaxed max-w-xl"
          >
            A real estate expert and strategic advisor with over 25 years of
            industry experience.
          </p>

          <div
            data-reveal
            className="mt-8 rounded-[28px] bg-foreground-950 text-background-50 p-7 md:p-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 grain-overlay opacity-20" />
            <div className="relative">
              <div className="text-[11px] uppercase tracking-[0.3em] text-primary-400 font-label mb-4">
                The One Team mindset
              </div>
              <p className="font-heading font-bold text-2xl md:text-3xl leading-tight tracking-[-0.02em]">
                Together, Everyone Achieves More.
              </p>
            </div>
          </div>

          <div data-reveal className="mt-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            >
              Meet the team
              <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
                <i className="ri-arrow-right-line" />
              </span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            data-reveal
            className="relative rounded-[36px] overflow-hidden aspect-[4/3] bg-background-200"
          >
            <img
              src={ADVISORY_IMAGE}
              alt="The Scripa Group reviewing a commercial site"
              title="Development and advisory at The Scripa Group"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/40 to-transparent" />
          </div>
          <div data-reveal className="mt-5 grid grid-cols-2 gap-5">
            <div className="rounded-[24px] bg-background-100 border border-background-200 p-5">
              <div className="font-heading font-extrabold text-3xl text-foreground-950">
                25+
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-foreground-500 font-label">
                Years experience
              </div>
            </div>
            <div className="rounded-[24px] bg-background-100 border border-background-200 p-5">
              <div className="font-heading font-extrabold text-3xl text-foreground-950">
                One
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-foreground-500 font-label">
                Team, start to finish
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
