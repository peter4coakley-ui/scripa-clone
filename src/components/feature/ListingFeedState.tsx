import { CONTACT, MLS_SHOWCASE_URL } from "@/mocks/site";

interface ListingFeedFallbackProps {
  variant?: "light" | "dark";
  title?: string;
  message?: string;
  note?: string;
  onRetry?: () => void;
}

/**
 * Shown when the live MLS feed answers with nothing. No placeholder properties
 * are invented here: the visitor is pointed at the full MLS search instead.
 */
export function ListingFeedFallback({
  variant = "light",
  title = "Live inventory is loading in",
  message = "Our MLS feed is between updates right now. Search the full Central New York MLS, or call the office and we will tell you what is available today.",
  note,
  onRetry,
}: ListingFeedFallbackProps) {
  const dark = variant === "dark";

  return (
    <div
      data-reveal
      className={
        dark
          ? "rounded-[32px] border border-background-50/15 bg-background-50/[0.04] px-7 py-14 md:px-12 md:py-16"
          : "rounded-[32px] border border-dashed border-background-300 bg-background-100 px-7 py-14 md:px-12 md:py-16"
      }
    >
      <div className="max-w-2xl mx-auto text-center">
        <span
          className={
            dark
              ? "mx-auto w-14 h-14 rounded-full bg-primary-500 text-background-50 flex items-center justify-center"
              : "mx-auto w-14 h-14 rounded-full bg-background-50 text-primary-500 border border-background-200 flex items-center justify-center"
          }
        >
          <i className="ri-search-eye-line text-2xl" aria-hidden="true" />
        </span>

        <h3
          className={
            dark
              ? "mt-6 font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.02em] text-background-50"
              : "mt-6 font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.02em] text-foreground-950"
          }
        >
          {title}
        </h3>

        <p
          className={
            dark
              ? "mt-4 text-sm md:text-base leading-relaxed text-background-300"
              : "mt-4 text-sm md:text-base leading-relaxed text-foreground-700"
          }
        >
          {message}
        </p>

        {note && (
          <p
            className={
              dark
                ? "mt-3 text-xs uppercase tracking-[0.16em] text-background-400 font-label"
                : "mt-3 text-xs uppercase tracking-[0.16em] text-foreground-500 font-label"
            }
          >
            {note}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={MLS_SHOWCASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
          >
            Search the full MLS
            <i
              className="ri-arrow-right-up-line transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={CONTACT.phoneHref}
            className={
              dark
                ? "inline-flex items-center gap-3 rounded-full border border-background-50/30 hover:bg-background-50 hover:text-foreground-950 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
                : "inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
            }
          >
            <i className="ri-phone-fill" aria-hidden="true" />
            Call {CONTACT.phoneDisplay}
          </a>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={
                dark
                  ? "inline-flex items-center gap-2 rounded-full border border-background-50/20 hover:border-background-50/50 text-background-200 font-semibold text-sm px-5 py-3.5 whitespace-nowrap cursor-pointer transition-all"
                  : "inline-flex items-center gap-2 rounded-full border border-background-300 hover:border-foreground-950 text-foreground-700 hover:text-foreground-950 font-semibold text-sm px-5 py-3.5 whitespace-nowrap cursor-pointer transition-all"
              }
            >
              <i className="ri-refresh-line" aria-hidden="true" />
              Refresh
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ListingFeedSkeleton({
  count = 3,
  variant = "light",
}: {
  count?: number;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={
            dark
              ? "rounded-[28px] overflow-hidden border border-background-50/10 bg-background-50/[0.04] animate-pulse"
              : "rounded-[28px] overflow-hidden border border-background-200 bg-background-50 animate-pulse"
          }
        >
          <div
            className={
              dark
                ? "aspect-[4/3] w-full bg-background-50/10"
                : "aspect-[4/3] w-full bg-background-200"
            }
          />
          <div className="p-6 space-y-3">
            <div
              className={
                dark
                  ? "h-4 w-3/4 rounded bg-background-50/10"
                  : "h-4 w-3/4 rounded bg-background-200"
              }
            />
            <div
              className={
                dark
                  ? "h-3 w-1/2 rounded bg-background-50/10"
                  : "h-3 w-1/2 rounded bg-background-200"
              }
            />
            <div
              className={
                dark
                  ? "h-3 w-2/3 rounded bg-background-50/10"
                  : "h-3 w-2/3 rounded bg-background-200"
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}
