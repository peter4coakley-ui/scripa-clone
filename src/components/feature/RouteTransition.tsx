import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";

/**
 * Page-change reveal built from three bold brand-red bars, with a small gap
 * between them so they read as separate strokes (echoing the Scripa Group mark).
 *
 * The transition now runs in the right order: bars rise up from the bottom and
 * fully cover the screen FIRST, the route swaps while the screen is hidden,
 * then the bars keep travelling up and off the top to unveil the new page.
 * That way the next page never flashes into view before the animation finishes.
 */
export default function RouteTransition() {
  const location = useLocation();
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const covered = useRef(false);
  const animating = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Desktop page changes go straight through with no bar overlay.
  const skipTransition = () => window.matchMedia("(min-width: 768px)").matches;

  const getEls = () => ({
    root: rootRef.current,
    bars: barRefs.current.filter(Boolean) as HTMLDivElement[],
  });

  // Rise the bars until the screen is fully covered, then run `mid` while hidden.
  const coverThen = useCallback((mid: () => void) => {
    const { root, bars } = getEls();
    if (!root || bars.length === 0) {
      mid();
      return;
    }
    tlRef.current?.kill();
    const tl = gsap.timeline();
    tlRef.current = tl;
    tl.set(root, { autoAlpha: 1 })
      .set(bars, { yPercent: 100 })
      .to(bars, {
        yPercent: 0,
        duration: 0.55,
        ease: "power2.inOut",
        stagger: 0.08,
      })
      .add(() => {
        covered.current = true;
        mid();
      }, "+=0.02");
  }, []);

  // Keep the bars travelling up and off the top to unveil the new page.
  const reveal = useCallback(() => {
    const { root, bars } = getEls();
    if (!root || bars.length === 0) {
      animating.current = false;
      covered.current = false;
      return;
    }
    tlRef.current?.kill();
    const tl = gsap.timeline({
      onComplete: () => {
        covered.current = false;
        animating.current = false;
      },
    });
    tlRef.current = tl;
    tl.set(root, { autoAlpha: 1 })
      .to(bars, {
        yPercent: -100,
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.08,
      })
      .set(bars, { yPercent: 100 })
      .set(root, { autoAlpha: 0 });
  }, []);

  // Intercept internal link clicks so the route swap happens under the bars.
  useEffect(() => {
    if (reduceMotion() || skipTransition()) return undefined;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        (anchor.getAttribute("rel") || "").includes("external")
      ) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const samePage =
        url.pathname === location.pathname &&
        url.search === location.search &&
        url.hash === location.hash;
      if (samePage) return;

      // A transition is already running: don't stack another one.
      if (animating.current) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      animating.current = true;
      coverThen(() => navigate(url.pathname + url.search + url.hash));
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [coverThen, navigate, location.pathname, location.search, location.hash]);

  // The route just changed. If we were covering, play the reveal.
  useEffect(() => {
    if (reduceMotion() || skipTransition()) return undefined;
    if (covered.current) {
      reveal();
    }
    return undefined;
  }, [location.pathname, reveal]);

  // Clean up any in-flight timeline on unmount.
  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    [],
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] invisible overflow-hidden"
    >
      <div className="flex h-full w-full gap-2 md:gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            className="relative h-full flex-1 bg-primary-500 translate-y-full"
          >
            <div className="absolute inset-0 grain-overlay opacity-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
