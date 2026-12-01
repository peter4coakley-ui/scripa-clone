import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/**
 * Boots the momentum smooth-scroll engine once, wired into GSAP ScrollTrigger.
 * Disabled on reduced-motion and touch devices so it never fights native scroll.
 */
export function initSmoothScroll(): Lenis | null {
  if (typeof window === "undefined") return null;
  if (lenis) return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return null;
  if (window.matchMedia("(pointer: coarse)").matches) return null;

  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  });

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function scrollToTop(): void {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    return;
  }
  window.scrollTo({ top: 0 });
}

export function scrollToSelector(selector: string): void {
  const el = document.querySelector(selector);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -10, duration: 1.2 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
