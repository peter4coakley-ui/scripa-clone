import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useIdxListings from "@/hooks/useIdxListings";
import {
  ListingFeedFallback,
  ListingFeedSkeleton,
} from "@/components/feature/ListingFeedState";
import { listingTitle } from "@/lib/listing";

gsap.registerPlugin(ScrollTrigger);

/**
 * Showroom: on desktop the inner panel sticks to the viewport and vertical
 * scroll pushes the property cards sideways. On mobile the row simply swipes.
 *
 * IMPORTANT: the "pin" is done with CSS position: sticky (never moves DOM
 * nodes) instead of GSAP's pin, so React can safely mount/unmount this section
 * on route changes without tripping a removeChild error.
 */
export default function HorizontalListings() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { featured, loading, isEmpty, reload } = useIdxListings();

  const cards = featured.slice(0, 12);
  const count = cards.length;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || count === 0) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      // Give the section extra scroll height so the sticky panel has room to travel.
      const setHeight = () => {
        section.style.height = `${window.innerHeight + getDistance()}px`;
      };
      setHeight();

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      window.addEventListener("resize", setHeight);
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener("resize", setHeight);
        tween.scrollTrigger?.kill();
        tween.kill();
        section.style.height = "";
      };
    });

    return () => mm.revert();
  }, [count]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-foreground-950 text-background-50"
    >
      <div className="relative lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-20 lg:py-0 overflow-hidden">
        <div className="absolute inset-0 grain-overlay opacity-10 pointer-events-none" />

        <div className="relative z-10 px-6 md:px-10 lg:px-14 mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-background-300 font-label mb-5">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              The showroom
            </div>
            <h2 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1]">
              Scroll the
              <br />
              <span className="text-primary-500">portfolio.</span>
            </h2>
          </div>
          {count > 0 && (
            <p className="hidden lg:flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-background-300 font-label">
              Keep scrolling
              <i className="ri-arrow-right-line text-primary-500" />
            </p>
          )}
        </div>

        <div className="relative z-10 px-6 md:px-10 lg:px-14">
          {loading ? (
            <div className="flex gap-5 lg:gap-6 overflow-hidden">
              {[0, 1, 2].map((key) => (
                <div
                  key={key}
                  className="shrink-0 w-[280px] sm:w-[340px] lg:w-[380px]"
                >
                  <div className="aspect-[4/5] rounded-[28px] bg-background-50/[0.06] border border-background-50/10 animate-pulse" />
                </div>
              ))}
            </div>
          ) : isEmpty ? (
            <ListingFeedFallback
              variant="dark"
              onRetry={reload}
              title="No active listings right now"
              message="We publish only properties our own agents represent. Search the full Central New York MLS, or call the office and we will tell you what is moving today."
            />
          ) : (
            <div
              ref={trackRef}
              className="relative flex gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 will-change-transform"
            >
              {cards.map((l, i) => (
                <Link
                  key={`${l.id}-${i}`}
                  to={`/listings/${l.id}`}
                  data-cursor-label="View"
                  className="group relative block shrink-0 snap-start w-[280px] sm:w-[340px] lg:w-[380px] aspect-[4/5] rounded-[28px] overflow-hidden bg-foreground-900 border border-background-50/10 cursor-pointer"
                >
                  {l.img && (
                    <img
                      src={l.img}
                      alt={`${l.category} property in ${l.area}`}
                      title={`${listingTitle(l)} - The Scripa Group`}
                      className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground-950 via-foreground-950/40 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full glass-dark px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-background-100 font-label">
                        {l.category}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.24em] text-background-300 font-label">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-primary-400 font-label mb-2 flex items-center gap-1.5">
                        <i className="ri-map-pin-2-line" />
                        {l.area}
                      </p>
                      <h3 className="font-heading font-bold text-2xl tracking-[-0.02em]">
                        {listingTitle(l)}
                      </h3>
                      {l.priceLabel && (
                        <p className="mt-2 font-heading font-extrabold text-xl text-background-50">
                          {l.priceLabel}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {l.specs.slice(0, 3).map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-background-200 font-label"
                          >
                            <i className="ri-checkbox-blank-circle-fill text-[5px] text-accent-500" />
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

              <div className="shrink-0 snap-start w-[280px] sm:w-[340px] lg:w-[380px] aspect-[4/5] rounded-[28px] bg-primary-500 text-background-50 p-8 flex flex-col justify-between">
                <i className="ri-arrow-right-up-line text-3xl" />
                <div>
                  <h3 className="font-heading font-extrabold text-3xl leading-tight tracking-[-0.02em]">
                    See all listings
                  </h3>
                  <p className="mt-3 text-sm text-background-100 leading-relaxed">
                    Commercial, residential, and land across Central New York.
                  </p>
                  <Link
                    to="/listings"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground-950 text-background-50 font-semibold text-sm px-5 py-3.5 whitespace-nowrap cursor-pointer"
                  >
                    Browse now
                    <i className="ri-arrow-right-line" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
