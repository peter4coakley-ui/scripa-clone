import { Link } from "react-router-dom";
import LegalNav from "./LegalNav";
import {
  BROKERAGE,
  EQUAL_HOUSING_LOGO,
  FAIR_HOUSING_NOTICE,
} from "@/lib/compliance";

/**
 * Shared compliance bar.
 *
 * Rendered above the footer on every page as part of the shared shell. It is
 * always visible, never collapsed behind a toggle, and uses high-contrast text
 * at a readable size on mobile.
 */
export default function ComplianceBar() {
  return (
    <aside
      aria-label="Fair housing notice and brokerage disclosures"
      className="border-t border-background-300 bg-background-200"
    >
      <div className="px-6 md:px-10 lg:px-14 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-10">
        <div className="flex items-start gap-4">
          <img
            src={EQUAL_HOUSING_LOGO}
            alt="Equal Housing Opportunity logo"
            title="Equal Housing Opportunity"
            width={40}
            height={40}
            className="w-10 h-10 object-contain shrink-0"
          />
          <div>
            <p className="text-[13px] leading-relaxed text-foreground-800">
              <span className="font-semibold text-foreground-950">
                Equal Housing Opportunity.
              </span>{" "}
              {BROKERAGE.legalName} does business in accordance with the federal Fair
              Housing Act and the New York State Human Rights Law.
            </p>
            <a
              href={FAIR_HOUSING_NOTICE.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex max-w-full flex-wrap items-center gap-1.5 text-[13px] font-semibold leading-snug text-foreground-950 hover:text-primary-500 underline underline-offset-4 transition-colors cursor-pointer"
            >
              <i className="ri-government-line text-[15px]" aria-hidden="true" />
              Official NYS Housing and Anti-Discrimination Notice ({FAIR_HOUSING_NOTICE.version})
              <i className="ri-external-link-line text-[12px]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:items-end">
          <LegalNav className="lg:text-right" />
          <p className="text-[11px] text-foreground-600">
            {BROKERAGE.legalName} · {BROKERAGE.addressFull} ·{" "}
            <a
              href={BROKERAGE.officePhoneHref}
              className="underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
            >
              {BROKERAGE.officePhoneDisplay}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-background-300">
        <div className="px-6 md:px-10 lg:px-14 py-3">
          <p className="text-[11px] leading-relaxed text-foreground-600">
            A posted notice is not the Housing and Anti-Discrimination Disclosure
            (DOS-2156) that a licensee must deliver at first substantive contact. Ask any
            agent for that disclosure in writing.{" "}
            <Link
              to="/fair-housing"
              className="underline underline-offset-2 hover:text-primary-500 transition-colors cursor-pointer"
            >
              Read the full notice
            </Link>
            .
          </p>
        </div>
      </div>
    </aside>
  );
}