import { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}

/**
 * Shared inner-page hero: dark image backdrop, eyebrow, oversized headline.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-foreground-950 text-background-50">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/70 via-foreground-950/70 to-foreground-950" />
        </div>
      )}
      <div className="relative z-10 px-6 md:px-10 lg:px-14 pt-36 md:pt-44 pb-16 md:pb-24 w-full">
        <div className="max-w-5xl">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-background-200 font-label mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            {eyebrow}
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[0.98]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-base md:text-lg text-background-200 leading-relaxed">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
