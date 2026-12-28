import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  IDX_RESIDENTIAL_RESULTS_URL,
  mountIdxResidentialShowcase,
  retryIdxResidentialShowcase,
  type IdxShowcaseStatus,
} from "@/lib/idxResidentialShowcase";
import { CONTACT } from "@/mocks/site";

/**
 * Live residential inventory from the MLS.
 *
 * The official IDX Broker showcase widget is mounted straight into this page,
 * inside a plain DOM container. No iframe, no srcdoc, no separate HTML
 * document. `src/lib/idxResidentialShowcase.ts` owns the lifecycle: one
 * instance per tab, natural height, and property or "view all" clicks that open
 * the MLS host as a full page in this tab.
 *
 * The same component is used by the homepage "Property worth looking at"
 * section and by the Residential Listings page, so both mount the identical
 * widget and share one instance as the visitor moves between pages.
 */

interface IdxResidentialShowcaseProps {
  /** Optional extra classes on the outer card. */
  className?: string;
}

export default function IdxResidentialShowcase({
  className = "",
}: IdxResidentialShowcaseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<IdxShowcaseStatus>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;
    return mountIdxResidentialShowcase(container, setStatus);
  }, [attempt]);

  const retry = useCallback(() => {
    retryIdxResidentialShowcase();
    setStatus("loading");
    setAttempt((value) => value + 1);
  }, []);

  const failed = status === "failed";

  return (
    <div
      className={`w-full min-w-0 overflow-visible rounded-[22px] border border-background-200 bg-background-50 sm:rounded-[28px] ${className}`}
    >
      <div className="flex flex-col gap-2.5 rounded-t-[22px] border-b border-background-200 bg-background-100 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-t-[28px] sm:px-5 sm:py-4">
        <div className="flex items-center gap-2.5">
          <span
            className={
              failed
                ? "h-2 w-2 rounded-full bg-foreground-400"
                : status === "ready"
                  ? "h-2 w-2 rounded-full bg-primary-500"
                  : "h-2 w-2 animate-pulse rounded-full bg-primary-500"
            }
            aria-hidden="true"
          />
          <span className="font-label text-[11px] uppercase tracking-[0.22em] text-foreground-700">
            {status === "ready"
              ? "Live MLS inventory"
              : failed
                ? "MLS widget unavailable"
                : "Connecting to the MLS"}
          </span>
        </div>

        <a
          href={IDX_RESIDENTIAL_RESULTS_URL}
          className="group inline-flex items-center gap-2 text-[12px] font-semibold text-foreground-950 transition-colors hover:text-primary-500"
        >
          View all residential results
          <i
            className="ri-arrow-right-up-line transition-transform group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {failed && (
        <div className="px-6 py-14 text-center md:px-10 md:py-16">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-background-200 bg-background-50 text-primary-500">
            <i className="ri-search-eye-line text-2xl" aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground-950">
            The live listing feed did not load
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground-700">
            The full MLS search opens the same active residential inventory. If it still
            does not appear, call the office and we will tell you what is available today.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={IDX_RESIDENTIAL_RESULTS_URL}
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3.5 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-600"
            >
              View listings on the MLS
              <i className="ri-arrow-right-up-line" aria-hidden="true" />
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-foreground-950 px-6 py-3.5 text-sm font-semibold text-background-50 transition-colors hover:bg-foreground-800"
            >
              <i className="ri-phone-fill" aria-hidden="true" />
              Call {CONTACT.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={retry}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-background-300 px-5 py-3.5 text-sm font-semibold text-foreground-800 transition-colors hover:border-foreground-950 hover:text-foreground-950"
            >
              <i className="ri-refresh-line" aria-hidden="true" />
              Try again
            </button>
          </div>
        </div>
      )}

      <div
        className={
          failed
            ? "hidden"
            : "relative w-full min-w-0 px-2 pb-2 pt-2 sm:px-4 sm:pb-4 sm:pt-4"
        }
      >
        {status === "loading" && (
          <div
            className="pointer-events-none absolute inset-x-2 top-2 flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[20px] bg-background-50 sm:inset-x-4 sm:top-4"
            aria-hidden="true"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-500" />
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-500 [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-500 [animation-delay:300ms]" />
            </span>
            <span className="font-label text-[11px] uppercase tracking-[0.22em] text-foreground-500">
              Loading live residential inventory
            </span>
          </div>
        )}

        <div
          ref={mountRef}
          data-idx-residential-showcase-mount
          className={
            status === "loading"
              ? "min-h-[320px] w-full min-w-0 overflow-visible"
              : "w-full min-w-0 overflow-visible"
          }
        />
      </div>

      <div className="rounded-b-[22px] border-t border-background-200 bg-background-100 px-4 py-3.5 sm:rounded-b-[28px] sm:px-5 sm:py-4">
        <p className="text-[11px] leading-relaxed text-foreground-600">
          Listing data is provided through IDX Broker by the participating MLS and is
          deemed reliable but not guaranteed. All information should be independently
          verified. Equal Housing Opportunity.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <Link
            to="/fair-housing"
            className="text-[11px] font-semibold text-foreground-950 underline underline-offset-4 transition-colors hover:text-primary-500"
          >
            Fair housing and equal opportunity
          </Link>
          <Link
            to="/standardized-operating-procedure"
            className="text-[11px] font-semibold text-foreground-950 underline underline-offset-4 transition-colors hover:text-primary-500"
          >
            Standardized operating procedure
          </Link>
        </div>
      </div>
    </div>
  );
}