import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";

const VALUES = [
  { icon: "ri-team-line", title: "One Team", body: "Together, Everyone Achieves More. Every deal gets the whole bench, not one agent." },
  { icon: "ri-map-pin-2-line", title: "Local First", body: "We work where we live. Brewerton and Central New York, street by street." },
  { icon: "ri-line-chart-line", title: "Straight Numbers", body: "Real comps and real timelines. No inflated expectations to win a listing." },
  { icon: "ri-time-line", title: "Long Game", body: "Most of our business comes from people we already worked with." },
];

export default function AboutPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "About | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="About"
        title={
          <>
            25 years of
            <br />
            <span className="text-primary-500">getting the job done.</span>
          </>
        }
        subtitle="The Scripa Group is a commercial and residential brokerage built on process, connections, and market knowledge."
        image="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/aa0bbf3d-88b7-455f-a054-29f3609d0126_compressed_advisory-1-scaled.webp"
      />

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div data-reveal className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              The founders
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-6xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              Joe Scripa
            </h2>
            <p data-reveal className="mt-6 text-lg md:text-xl text-foreground-700 leading-relaxed max-w-xl">
              A real estate expert and strategic advisor with over 25 years of industry
              experience.
            </p>
            <p data-reveal className="mt-5 text-foreground-700 leading-relaxed max-w-xl">
              Joe has guided clients through relocation, expansion, and the deals
              that come with growth. The approach is simple: understand the goal, map the
              options, and stay in the room until it closes.
            </p>
            <div data-reveal className="mt-8">
              <Link
                to="/team"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
              >
                Meet the team
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div data-reveal className="rounded-[36px] overflow-hidden aspect-[4/3] bg-background-200">
              <img
                src="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3929a33f-9e05-4537-8dca-e6873c6dca27_compressed_Joe-Headshot-office.webp"
                alt="Joe Scripa, founder of The Scripa Group"
                title="Joe Scripa, founder of The Scripa Group"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div data-reveal className="rounded-[36px] overflow-hidden aspect-[4/3] bg-background-200">
              <img
                src="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/af487d48-fd0f-4d80-ae4b-03dde1a706da_compressed_IMG_8973-1.webp"
                alt="Nicole Bronner, co-founder of The Scripa Group"
                title="Nicole Bronner, co-founder of The Scripa Group"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-6xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              Nicole &ldquo;Nikki&rdquo; Bronner
            </h2>
            <p data-reveal className="mt-6 text-lg md:text-xl text-foreground-700 leading-relaxed max-w-xl">
              Founding Agent of The Scripa Group.
            </p>
            <p data-reveal className="mt-5 text-foreground-700 leading-relaxed max-w-xl">
              A reflection on leadership, loyalty, and gratitude. This piece honors Nikki Bronner
              for her decade-long commitment to The Scripa Group. From being a founding teammate
              to a trusted confidant, Nikki&rsquo;s professionalism, resilience, and ability to
              lift others are celebrated, illustrating the impact one person can have on a
              company and its community.
            </p>
            <a
              data-reveal
              href="https://www.linkedin.com/pulse/yes-you-can-story-loyalty-leadership-power-one-person-joe-scripa-aspwe/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 cursor-pointer transition-colors group"
            >
              Read the Story on LinkedIn
              <i className="ri-arrow-right-up-line transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background-50 py-20 md:py-28">
        <div className="px-6 md:px-10 lg:px-14">
          <div data-reveal className="max-w-2xl mb-12">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              How we work
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                data-reveal
                data-delay={(i % 4) * 0.07}
                className="rounded-[28px] bg-background-50 border border-background-200 p-7 card-lift"
              >
                <span className="w-12 h-12 rounded-2xl bg-foreground-950 text-background-50 flex items-center justify-center">
                  <i className={`${v.icon} text-xl`} />
                </span>
                <h3 className="mt-6 font-heading font-bold text-xl text-foreground-950">{v.title}</h3>
                <p className="mt-3 text-sm text-foreground-600 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand variant="red" eyebrow="Let's talk" title="Tell us what you are planning." />
    </div>
  );
}