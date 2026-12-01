import useScrollReveal from "@/hooks/useScrollReveal";
import CareersForm from "@/components/feature/CareersForm";

export default function CareersBand() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="careers"
      ref={ref}
      className="bg-foreground-950 text-background-50 py-20 md:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div
            data-reveal
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-background-300 font-label mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            Real Estate Brokerage Redefined
          </div>
          <h2
            data-reveal
            className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.04em] leading-[0.98]"
          >
            Own your brand, your future, your{" "}
            <span className="text-primary-500">legacy!</span>
          </h2>
          <p
            data-reveal
            className="mt-7 max-w-md text-background-200 leading-relaxed"
          >
            If you are a licensed agent who wants more support and less ceiling,
            we should talk. Tell us a little about yourself below.
          </p>

          <div data-reveal className="mt-9 flex flex-wrap gap-2">
            {[
              "Mentorship",
              "Marketing support",
              "Flexible splits",
              "Local leads",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full glass-dark px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-background-100 font-label"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div data-reveal className="lg:col-span-7">
          <CareersForm />
        </div>
      </div>
    </section>
  );
}
