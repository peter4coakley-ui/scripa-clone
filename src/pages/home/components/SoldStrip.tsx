import { Link } from "react-router-dom";
import useScrollReveal from "@/hooks/useScrollReveal";
import { SOLD } from "@/mocks/sold";

/**
 * Recently closed band. Properties are shown desaturated to read as "done"
 * and return to full color on hover, contrasting with active listings.
 */
export default function SoldStrip() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="sold" ref={ref} className="bg-background-100 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Recently closed
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              Sold and
              <br />
              <span className="text-[#ff0000]">settled.</span>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-foreground-700 md:text-right">
            A sample of properties we recently moved for owners across Central
            New York.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLD.map((s, i) => (
            <article
              key={s.id}
              data-reveal
              data-delay={(i % 3) * 0.08}
              className="group rounded-[28px] overflow-hidden bg-background-50 border border-background-200"
            >
              <div className="relative aspect-[4/3] w-full bg-background-200 overflow-hidden">
                <img
                  src={s.img}
                  alt={`${s.category} property sold in ${s.area}`}
                  title={`Sold: ${s.address} - The Scripa Group`}
                  className="w-full h-full object-cover object-top grayscale-[0.7] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700"
                />
                <div className="absolute inset-0 bg-foreground-950/25 group-hover:bg-foreground-950/10 transition-colors duration-500" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-foreground-950 text-background-50 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] font-label">
                  <i className="ri-checkbox-circle-fill text-primary-500 text-[11px]" />
                  Sold
                </span>
                <span className="absolute bottom-4 left-4 rounded-full glass-dark px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-background-100 font-label">
                  {s.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-foreground-950 tracking-[-0.01em]">
                      {s.address}
                    </h3>
                    <p className="mt-1 text-sm text-foreground-600 flex items-center gap-1.5">
                      <i className="ri-map-pin-2-line text-primary-500" />
                      {s.area}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-heading font-extrabold text-xl text-foreground-950">
                      {s.price}
                    </div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-foreground-500 font-label">
                      Closed {s.closed}
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-background-200 flex flex-wrap items-center gap-3">
                  {s.specs.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground-600 font-label"
                    >
                      <i className="ri-checkbox-blank-circle-fill text-[5px] text-accent-500" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[28px] bg-background-50 border border-background-200 px-6 md:px-9 py-6"
        >
          <p className="text-foreground-700 text-center sm:text-left">
            Thinking about selling? Find out what your property is worth.
          </p>
          <Link
            to="/seller-guide"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
          >
            Request a valuation
            <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
