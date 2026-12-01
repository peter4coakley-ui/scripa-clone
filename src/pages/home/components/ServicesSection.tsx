import { Link } from "react-router-dom";
import useScrollReveal from "@/hooks/useScrollReveal";
import { SERVICES } from "@/mocks/services";
import { CONTACT } from "@/mocks/site";

export default function ServicesSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className="bg-background-50 py-20 md:py-28"
    >
      <div className="px-6 md:px-10 lg:px-14">
        <div className="mb-12 max-w-3xl">
          <div
            data-reveal
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            What we do
          </div>
          <h2
            data-reveal
            className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1] text-foreground-950"
          >
            What we do.
            <br />
            <span className="text-[#ff0000]"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              to={`/${s.slug}`}
              data-reveal
              data-delay={i * 0.08}
              data-cursor-label="Explore"
              className="card-lift media-zoom group relative rounded-[28px] overflow-hidden bg-foreground-950 text-background-50 cursor-pointer block"
            >
              <div className="relative aspect-[3/4] w-full">
                <img
                  src={s.img}
                  alt={s.name}
                  title={`${s.name} - The Scripa Group`}
                  className="w-full h-full object-cover object-center opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground-950 via-foreground-950/60 to-foreground-950/10" />
              </div>
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-background-200 font-label">
                    {s.index}
                  </span>
                  <span className="w-9 h-9 rounded-full glass-dark flex items-center justify-center text-primary-500">
                    <i className={`${s.icon} text-base`} />
                  </span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-2xl leading-tight tracking-[-0.02em]">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-primary-400 font-label">
                    {s.tagline}
                  </p>
                  <p className="mt-3 text-sm text-background-200 leading-relaxed">
                    {s.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-background-50">
                    Learn more
                    <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[28px] bg-background-100 border border-background-200 px-6 md:px-9 py-6"
        >
          <p className="text-foreground-700 text-center sm:text-left">
            Not sure where you fit? A quick call usually sorts it out.
          </p>
          <a
            href={CONTACT.phoneHref}
            className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
          >
            <i className="ri-phone-fill text-primary-400" />
            {CONTACT.phoneDisplay}
            <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
