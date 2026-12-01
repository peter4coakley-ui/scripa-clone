import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 25, suffix: "+", label: "Years in Central New York", accent: true },
  { value: 4, suffix: "", label: "Core Service Lines", accent: false },
  { value: 8, suffix: "", label: "Neighborhoods Covered", accent: false },
  {
    value: 2,
    suffix: "",
    label: "Sectors: Commercial & Residential",
    accent: false,
  },
];

/** Dark band with numbers that count up when it scrolls into view. */
export default function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const end = Number(node.dataset.count || 0);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end,
          duration: 1.7,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.v));
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-foreground-950 text-background-50 overflow-hidden"
    >
      <div className="absolute inset-0 grain-overlay opacity-15 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14 py-20 md:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <div className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-[-0.04em] leading-none">
                <span data-count={s.value}>0</span>
                <span
                  className={s.accent ? "text-[#ff0000]" : "text-primary-500"}
                >
                  {s.suffix}
                </span>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-background-300 font-label max-w-[16ch]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
