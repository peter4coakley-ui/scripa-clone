import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { SERVICES, type ServiceItem } from "@/mocks/services";

interface ServiceDetailProps {
  service: ServiceItem;
  /**
   * Optional live content band rendered between "How we help" and the other
   * services strip. Only the residential page passes anything here.
   */
  listings?: {
    eyebrow: string;
    title: string;
    body: string;
    content: ReactNode;
  };
}

export default function ServiceDetail({ service, listings }: ServiceDetailProps) {
  const ref = useScrollReveal<HTMLDivElement>();
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Services"
        title={
          <>
            {service.name}
            <br />
            <span className="text-primary-500">{service.tagline}</span>
          </>
        }
        subtitle={service.desc}
        image={service.img}
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div data-reveal className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              How we help
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
            >
              Straight answers.
              <br />
              Sharp execution.
            </h2>
            <p data-reveal className="mt-6 text-foreground-700 leading-relaxed max-w-md">
              {service.intro}
            </p>
            <div data-reveal className="mt-8 rounded-[28px] bg-background-100 border border-background-200 p-6">
              <div className="font-heading font-extrabold text-3xl text-foreground-950">
                {service.stat}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-foreground-500 font-label">
                {service.statLabel}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.points.map((p, i) => (
                <div
                  key={p}
                  data-reveal
                  data-delay={(i % 2) * 0.06}
                  className="rounded-[24px] bg-background-50 border border-background-200 p-6 card-lift"
                >
                  <span className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className="ri-check-line" />
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-lg text-foreground-950 leading-tight">
                    {p}
                  </h3>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-6 rounded-[28px] bg-foreground-950 text-background-50 p-7 md:p-9 relative overflow-hidden">
              <div className="absolute inset-0 grain-overlay opacity-20" />
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-primary-400 font-label mb-3">
                    Next step
                  </div>
                  <p className="font-heading font-bold text-2xl leading-tight max-w-sm">
                    Tell us about the property or the plan.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all shrink-0"
                >
                  Start a conversation
                  <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {listings && (
        <section className="bg-foreground-950 text-background-50 py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 grain-overlay opacity-15" aria-hidden="true" />
          <div className="relative px-6 md:px-10 lg:px-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div
                  data-reveal
                  className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-primary-400 font-label mb-5"
                >
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  {listings.eyebrow}
                </div>
                <h2
                  data-reveal
                  className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02]"
                >
                  {listings.title}
                </h2>
                <p data-reveal className="mt-5 text-background-300 leading-relaxed max-w-xl">
                  {listings.body}
                </p>
              </div>
              <Link
                to="/listings?type=residential"
                data-reveal
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-background-50/25 px-6 py-3.5 text-sm font-semibold text-background-50 transition-colors hover:border-primary-500 hover:text-primary-400 cursor-pointer"
              >
                All residential listings
                <i
                  className="ri-arrow-right-line transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-10 md:mt-12">{listings.content}</div>
          </div>
        </section>
      )}

      <section className="bg-background-100 py-16 md:py-20">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-8">
            Other services
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {others.map((s) => (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                data-reveal
                className="card-lift group rounded-[24px] bg-background-50 border border-background-200 p-6 cursor-pointer block"
              >
                <span className="w-11 h-11 rounded-2xl bg-foreground-950 text-background-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                  <i className={`${s.icon} text-lg`} />
                </span>
                <h3 className="mt-5 font-heading font-bold text-lg text-foreground-950">{s.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-primary-500 font-label">
                  {s.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand variant="red" />
    </div>
  );
}