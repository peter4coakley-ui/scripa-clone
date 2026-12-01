import { useEffect, useState } from "react";
import gsap from "gsap";
import useScrollReveal from "@/hooks/useScrollReveal";
import { TESTIMONIALS } from "@/mocks/testimonials";

export default function TestimonialsSection() {
  const ref = useScrollReveal<HTMLElement>();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    gsap.fromTo(
      ".rev-body",
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
    );
  }, [index]);

  const item = TESTIMONIALS[index];

  return (
    <section
      id="reviews"
      ref={ref}
      className="bg-foreground-950 text-background-50 py-20 md:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 grain-overlay opacity-25 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-background-300 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Client reviews
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1.02]"
            >
              In their
              <br />
              <span className="text-primary-500">own words.</span>
            </h2>

            <div data-reveal className="mt-9 flex items-center gap-3">
              <button
                onClick={() =>
                  setIndex(
                    (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                  )
                }
                className="w-12 h-12 rounded-full border border-background-50/25 hover:bg-background-50 hover:text-foreground-950 flex items-center justify-center cursor-pointer transition-all"
                aria-label="Previous review"
              >
                <i className="ri-arrow-left-line text-lg" />
              </button>
              <button
                onClick={() => setIndex((index + 1) % TESTIMONIALS.length)}
                className="w-12 h-12 rounded-full border border-background-50/25 hover:bg-background-50 hover:text-foreground-950 flex items-center justify-center cursor-pointer transition-all"
                aria-label="Next review"
              >
                <i className="ri-arrow-right-line text-lg" />
              </button>
              <div className="ml-3 text-sm text-background-300 font-label">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(TESTIMONIALS.length).padStart(2, "0")}
              </div>
            </div>

            <div data-reveal className="mt-8 flex flex-wrap gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Read review from ${t.name}`}
                  className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-label cursor-pointer transition-all border ${
                    i === index
                      ? "bg-primary-500 border-primary-500 text-background-50"
                      : "border-background-50/25 text-background-300 hover:text-background-50"
                  }`}
                >
                  {t.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rev-body relative rounded-[32px] glass-dark p-8 md:p-12">
              <i className="ri-double-quotes-l text-5xl md:text-6xl text-primary-500" />
              <p className="mt-4 font-heading font-medium text-xl md:text-2xl lg:text-[30px] leading-[1.3] tracking-[-0.015em]">
                {item.quote}
              </p>
              <div className="mt-9 pt-6 border-t border-background-50/15 flex items-center justify-between gap-4">
                <div>
                  <div className="font-heading font-bold text-lg">
                    {item.name}
                  </div>
                  <div className="text-sm text-background-300">{item.role}</div>
                </div>
                <div className="flex items-center gap-1 text-primary-500 shrink-0">
                  {[0, 1, 2, 3, 4].map((k) => (
                    <i key={k} className="ri-star-fill text-sm" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
