import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals every element marked with [data-reveal] inside the returned ref
 * as it scrolls into view. Optional [data-delay] adds a stagger in seconds.
 */
export default function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
      items.forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.fromTo(
          el,
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay,
            ease: "expo.out",
            clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });
      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return ref;
}
