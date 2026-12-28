import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { CONTACT, TRUST_PILLS } from "@/mocks/site";
import MlsSearchBar from "./MlsSearchBar";

const HERO_POSTER =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp";

const HERO_VIDEO =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/ec7cb682-f2e7-4274-bc33-c6213db73328_try-again.mp4";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-fade",
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.35, clearProps: "all" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-foreground-950 text-background-50"
    >
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          aria-label="The Scripa Group showreel"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-foreground-950/60 via-foreground-950/60 to-foreground-950" />
      </div>

      <div className="relative z-10 min-h-[100svh] w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 pt-24 pb-20 sm:pt-32 sm:pb-20">
        <div className="hero-fade flex items-center justify-center gap-2.5 sm:gap-3 text-[9px] leading-relaxed sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.3em] text-background-200 font-label mb-5 sm:mb-7 text-center">
          <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />
          <span>Brewerton NY - Commercial + Residential Brokerage</span>
        </div>

        <div className="hero-fade w-full min-w-0 max-w-4xl">
          <MlsSearchBar />
        </div>

        <div className="hero-fade mt-7 flex w-full max-w-md flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={CONTACT.phoneHref}
            data-magnetic
            className="magnetic group inline-flex w-full items-center justify-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-[15px] px-6 py-4 whitespace-nowrap cursor-pointer transition-all relative overflow-hidden animate-shine ring-1 ring-background-50/20 sm:w-auto"
          >
            <i className="ri-phone-fill" />
            Call {CONTACT.phoneDisplay}
            <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <i className="ri-arrow-right-line" />
            </span>
          </a>
          <Link
            to="/listings"
            data-magnetic
            className="magnetic group inline-flex w-full items-center justify-center gap-2 rounded-full bg-background-50 hover:bg-background-100 text-foreground-950 font-semibold text-[15px] px-6 py-4 whitespace-nowrap cursor-pointer transition-colors sm:w-auto"
          >
            View Properties
            <span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <i className="ri-arrow-right-up-line" />
            </span>
          </Link>
        </div>

        <div className="hero-fade mt-9 pt-6 border-t border-background-50/15 flex flex-wrap items-center justify-center gap-2 w-full max-w-4xl sm:mt-12 sm:pt-6">
          {TRUST_PILLS.map((t) => (
            <div
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-background-100 font-label cursor-default sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]"
            >
              <i className="ri-checkbox-blank-circle-fill text-primary-500 text-[6px]" />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}