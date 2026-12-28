import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "@/mocks/site";

export interface ArticleSection {
  id: string;
  label: string;
}

interface ArticleShellProps {
  category: string;
  title: ReactNode;
  summary: string;
  image: string;
  imageAlt: string;
  imageTitle: string;
  publishedLabel: string;
  publishedIso: string;
  sections: ArticleSection[];
  /** Copy for the sticky contact rail. Defaults keep older posts unchanged. */
  railEyebrow?: string;
  railNote?: string;
  children: ReactNode;
}

/**
 * Article frame used by Scripa News posts. Mirrors the inner-page hero used
 * elsewhere on the site, then splits into a reading column plus a sticky rail.
 */
export default function ArticleShell({
  category,
  title,
  summary,
  image,
  imageAlt,
  imageTitle,
  publishedLabel,
  publishedIso,
  sections,
  railEyebrow = "Selling a building",
  railNote = "Bring the rent roll and the last two years of expenses, and we can tell you what a buyer will see.",
  children,
}: ArticleShellProps) {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-foreground-950 text-background-50">
        <div className="absolute inset-0 grain-overlay opacity-25 pointer-events-none" />
        <div className="relative z-10 px-6 pt-28 pb-12 sm:pt-32 md:px-10 md:pb-20 md:pt-40 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-background-300 font-label"
              >
                <Link to="/news" className="hover:text-primary-400 transition-colors cursor-pointer">
                  Scripa News
                </Link>
                <i className="ri-arrow-right-s-line" aria-hidden="true" />
                <span className="text-primary-400">{category}</span>
              </nav>

              <h1 className="mt-6 font-heading font-extrabold text-[2rem] sm:text-5xl lg:text-[3.4rem] tracking-[-0.035em] leading-[1.03]">
                {title}
              </h1>

              <p className="mt-6 max-w-2xl text-base md:text-lg text-background-200 leading-relaxed">
                {summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em] font-label text-background-300">
                <span className="inline-flex items-center gap-2">
                  <i className="ri-building-2-line text-sm" aria-hidden="true" />
                  By The Scripa Group
                </span>
                <time dateTime={publishedIso} className="inline-flex items-center gap-2">
                  <i className="ri-calendar-line text-sm" aria-hidden="true" />
                  {publishedLabel}
                </time>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="w-full h-[230px] sm:h-[300px] lg:h-[340px] rounded-[28px] overflow-hidden border border-background-50/10">
                <img
                  src={image}
                  alt={imageAlt}
                  title={imageTitle}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-50 py-14 md:py-20">
        <div className="px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <nav aria-label="In this article" className="lg:hidden -mx-6 px-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-foreground-500 font-label">
                In this article
              </p>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                {sections.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-background-300 bg-background-100 px-3.5 py-2 text-[11px] font-medium text-foreground-700 transition-colors hover:border-primary-400 hover:text-foreground-950"
                  >
                    <span className="font-heading font-extrabold text-[10px] text-primary-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>

            <article className="lg:col-span-8 min-w-0">{children}</article>

            <aside className="lg:col-span-4 min-w-0">
              <div className="lg:sticky lg:top-28 space-y-6">
                <nav
                  aria-label="In this article"
                  className="rounded-[24px] border border-background-200 bg-background-100 p-6"
                >
                  <p className="text-[10px] uppercase tracking-[0.24em] text-foreground-500 font-label">
                    In this article
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {sections.map((s, i) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="group flex items-start gap-3 text-sm text-foreground-700 hover:text-primary-600 transition-colors cursor-pointer"
                        >
                          <span className="font-heading font-extrabold text-[11px] text-foreground-400 group-hover:text-primary-500 mt-0.5 shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-snug">{s.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="rounded-[24px] bg-foreground-950 text-background-50 p-6">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-background-300 font-label">
                    {railEyebrow}
                  </p>
                  <p className="mt-3 text-sm text-background-200 leading-relaxed">
                    {railNote}
                  </p>
                  <a
                    href={CONTACT.phoneHref}
                    className="mt-5 flex items-center justify-between gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-5 py-3.5 cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <i className="ri-phone-fill" aria-hidden="true" />
                      {CONTACT.phoneDisplay}
                    </span>
                    <i className="ri-arrow-right-line" aria-hidden="true" />
                  </a>
                  <Link
                    to="/contact"
                    className="mt-3 flex items-center justify-between gap-3 rounded-full border border-background-50/30 hover:bg-background-50 hover:text-foreground-950 font-semibold text-sm px-5 py-3.5 cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <i className="ri-mail-line" aria-hidden="true" />
                      Send a message
                    </span>
                    <i className="ri-arrow-right-line" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}