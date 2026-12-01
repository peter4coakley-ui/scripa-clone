import { useState } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { NEIGHBORHOODS } from "@/mocks/neighborhoods";

/** Interactive map: pick an area on the left, the map recenters on the right. */
export default function NeighborhoodMap() {
  const [activeName, setActiveName] = useState(NEIGHBORHOODS[0].name);
  const ref = useScrollReveal<HTMLDivElement>();

  const active =
    NEIGHBORHOODS.find((n) => n.name === activeName) ?? NEIGHBORHOODS[0];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(active.mapQuery)}&z=12&output=embed`;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
    >
      <div data-reveal className="lg:col-span-4 flex flex-col gap-2">
        {NEIGHBORHOODS.map((n) => {
          const isActive = n.name === active.name;
          return (
            <button
              key={n.name}
              type="button"
              onClick={() => setActiveName(n.name)}
              className={`group w-full text-left rounded-2xl border px-5 py-4 cursor-pointer transition-all ${
                isActive
                  ? "bg-foreground-950 text-background-50 border-foreground-950"
                  : "bg-background-100 text-foreground-950 border-background-200 hover:border-foreground-950/30"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-heading font-bold text-lg tracking-[-0.01em]">
                  {n.name}
                </span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-primary-500 text-background-50"
                      : "bg-background-200 text-foreground-700"
                  }`}
                >
                  <i className="ri-map-pin-2-line text-sm" />
                </span>
              </div>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isActive ? "text-background-200" : "text-foreground-600"
                }`}
              >
                {n.note}
              </p>
            </button>
          );
        })}
      </div>

      <div data-reveal data-delay="0.08" className="lg:col-span-8">
        <div className="relative h-[420px] lg:h-full min-h-[420px] rounded-[28px] overflow-hidden border border-background-200 bg-background-100">
          <iframe
            key={active.name}
            title={`Map of ${active.name}, New York`}
            src={mapSrc}
            className="w-full h-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-4 left-4 rounded-full bg-background-50/95 backdrop-blur px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-foreground-950 font-label shadow-sm">
            {active.name}, NY
          </div>
        </div>
      </div>
    </div>
  );
}
