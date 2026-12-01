import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import CareersForm from "@/components/feature/CareersForm";
import useScrollReveal from "@/hooks/useScrollReveal";

const PERKS = [
  {
    icon: "ri-user-star-line",
    title: "Mentorship",
    body: "Work alongside a team with decades of deal experience.",
  },
  {
    icon: "ri-megaphone-line",
    title: "Marketing support",
    body: "Listing presentation, photography, and promotion handled.",
  },
  {
    icon: "ri-scales-3-line",
    title: "Flexible splits",
    body: "Terms that make sense for where you are in your career.",
  },
  {
    icon: "ri-map-pin-2-line",
    title: "Local leads",
    body: "Real enquiries from the markets we already work.",
  },
];

export default function CareersPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title =
      "Careers | Real Estate Brokerage Redefined, The Scripa Group";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Own your brand, your
            <br />
            future, your <span className="text-primary-500">legacy!</span>
          </>
        }
        subtitle="Real estate brokerage redefined. If you want more support and less ceiling, let's talk."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {PERKS.map((p, i) => (
              <div
                key={p.title}
                data-reveal
                data-delay={(i % 4) * 0.07}
                className="rounded-[28px] bg-background-100 border border-background-200 p-7 card-lift"
              >
                <span className="w-12 h-12 rounded-2xl bg-primary-500 text-background-50 flex items-center justify-center">
                  <i className={`${p.icon} text-xl`} />
                </span>
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-foreground-600 leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div
                data-reveal
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Get in touch
              </div>
              <h2
                data-reveal
                className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground-950"
              >
                Work with us.
              </h2>
              <p
                data-reveal
                className="mt-5 text-foreground-700 leading-relaxed max-w-md"
              >
                Tell us where you are in your career and what you are looking
                for next.
              </p>
            </div>
            <div data-reveal className="lg:col-span-7">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        variant="dark"
        eyebrow="Questions"
        title="Prefer to just call?"
      />
    </div>
  );
}
