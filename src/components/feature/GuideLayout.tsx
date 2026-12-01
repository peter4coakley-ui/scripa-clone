import { ReactNode } from "react";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";

export interface GuideStep {
  title: string;
  body: string;
}

interface GuideLayoutProps {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  image?: string;
  introTitle: string;
  intro: string;
  steps: GuideStep[];
}

export default function GuideLayout({
  eyebrow,
  title,
  subtitle,
  image,
  introTitle,
  intro,
  steps,
}: GuideLayoutProps) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        image={image}
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <div
                data-reveal
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                {eyebrow}
              </div>
              <h2
                data-reveal
                className="font-heading font-extrabold text-3xl md:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
              >
                {introTitle}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p data-reveal className="text-foreground-700 leading-relaxed">
                {intro}
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                data-delay={(i % 3) * 0.07}
                className="rounded-[28px] bg-background-100 border border-background-200 p-7 card-lift list-none"
              >
                <span className="font-heading font-extrabold text-3xl text-primary-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950 leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-foreground-600 leading-relaxed">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand variant="dark" />
    </div>
  );
}
