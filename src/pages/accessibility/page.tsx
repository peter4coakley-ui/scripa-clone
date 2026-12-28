import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/feature/PageHero";
import useScrollReveal from "@/hooks/useScrollReveal";
import { BROKERAGE, OFFICIAL_LINKS } from "@/lib/compliance";

const COMMITMENTS = [
  {
    icon: "ri-keyboard-line",
    title: "Keyboard access",
    body: "Every link, form field and control can be reached and used with a keyboard, with a visible focus outline so you can see where you are.",
  },
  {
    icon: "ri-contrast-2-line",
    title: "Readable contrast",
    body: "Text is set against backgrounds chosen to keep contrast high, including the small legal text in the footer on a phone.",
  },
  {
    icon: "ri-font-size",
    title: "Resizable text",
    body: "Text can be enlarged in the browser without the layout cutting off content or hiding a notice.",
  },
  {
    icon: "ri-image-line",
    title: "Described images",
    body: "Photos and logos carry alternative text, and decorative elements are hidden from screen readers so they are not announced as noise.",
  },
  {
    icon: "ri-play-circle-line",
    title: "Reduced motion",
    body: "If your device asks for reduced motion, the site turns off the animation and smooth scrolling.",
  },
  {
    icon: "ri-link",
    title: "Clear structure",
    body: "Pages use real headings, landmarks and lists so screen reader navigation works as expected.",
  },
];

export default function AccessibilityPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    document.title = "Accessibility Statement | The Scripa Group";
  }, []);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Accessibility"
        title={
          <>
            Built to be
            <br />
            <span className="text-primary-500">read by everyone.</span>
          </>
        }
        subtitle="If any part of this site is hard to use, tell us and we will help you directly and fix the page."
      />

      <section className="bg-background-50 py-16 md:py-24">
        <div className="px-6 md:px-10 lg:px-14 max-w-4xl">
          <div data-reveal className="rounded-[28px] border border-background-200 bg-background-100 p-7 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label">
              Statement
            </p>
            <p className="mt-4 text-foreground-700 leading-relaxed">
              {BROKERAGE.legalName} wants everyone who visits this site to be able to find
              a property, read a disclosure and contact us. We aim to meet the Web Content
              Accessibility Guidelines (WCAG) 2.1 Level AA as a working target. This is a
              design goal we keep working toward, not a claim that every page has been
              certified or fully audited.
            </p>
            <p className="mt-4 text-foreground-700 leading-relaxed">
              Accessibility work is ongoing. When we change a page, we check keyboard
              order, contrast and screen reader structure before it goes live.
            </p>
          </div>

          <div data-reveal className="mt-12">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-foreground-950">
              What that means here
            </h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-5">
              {COMMITMENTS.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-background-200 bg-background-100 p-6"
                >
                  <span className="w-10 h-10 rounded-xl bg-secondary-100 text-secondary-900 flex items-center justify-center">
                    <i className={`${c.icon} text-lg`} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-foreground-950">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="mt-12 grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-background-200 bg-background-100 p-6">
              <h2 className="font-heading font-bold text-lg text-foreground-950">
                Known limitations
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-foreground-700 leading-relaxed">
                <li className="flex gap-2">
                  <i className="ri-subtract-line text-foreground-500 mt-[3px]" aria-hidden="true" />
                  <span>
                    Property data is supplied by a third party listing feed. Some listing
                    descriptions and photo captions come to us in a form we cannot fully
                    control.
                  </span>
                </li>
                <li className="flex gap-2">
                  <i className="ri-subtract-line text-foreground-500 mt-[3px]" aria-hidden="true" />
                  <span>
                    Embedded maps and external government pages are operated by other
                    organizations and are not under our control.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-primary-200 bg-primary-50/60 p-6">
              <h2 className="font-heading font-bold text-lg text-foreground-950">
                Tell us about a barrier
              </h2>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                If a page blocks you, call the office. We will read the information to you
                or send it in another format, and we will fix the page.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href={BROKERAGE.officePhoneHref}
                  className="flex items-center gap-2 font-semibold text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
                >
                  <i className="ri-phone-fill" aria-hidden="true" />
                  {BROKERAGE.officePhoneDisplay}
                </a>
                <p className="text-foreground-600 text-xs leading-relaxed">
                  {BROKERAGE.legalName}, {BROKERAGE.addressFull}
                </p>
              </div>
            </div>
          </div>

          <div data-reveal className="mt-10">
            <p className="text-sm text-foreground-700 leading-relaxed">
              Accessibility guidance referenced:{" "}
              <a
                href={OFFICIAL_LINKS.ada}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground-950 underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
              >
                ADA.gov
              </a>{" "}
              and the Web Content Accessibility Guidelines published by the W3C.
            </p>
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/fair-housing"
              className="inline-flex items-center gap-2 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Fair Housing
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 rounded-full border border-background-400 hover:border-foreground-950 text-foreground-800 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}