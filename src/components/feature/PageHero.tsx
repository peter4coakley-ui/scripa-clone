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
export default function PageHero({ eyebrow, title, subtitle, image, children }: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-foreground-950 text-background-50">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover object-center opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/70 via-foreground-950/70 to-foreground-950" />
        </div>
      )}
      <div className="relative z-10 w-full px-6 pt-28 pb-14 sm:px-6 sm:pt-36 md:px-10 md:pb-24 md:pt-44 lg:px-14">
        <div className="max-w-5xl">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-background-200 font-label mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            {eyebrow}
          </div>
          <h1 className="font-heading font-extrabold text-[2.1rem] sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[0.98]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-background-200 sm:mt-6 md:text-lg">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}