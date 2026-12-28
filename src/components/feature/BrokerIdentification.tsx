import { Link } from "react-router-dom";
import { BROKERAGE } from "@/lib/compliance";

interface BrokerIdentificationProps {
  /** Dark text for light surfaces (default), light text for dark surfaces. */
  tone?: "light-surface" | "dark-surface";
}

/**
 * Shared brokerage identification block.
 *
 * Shows the licensed entity name, office telephone, office address, and the
 * principal broker. Uses verified values only; no license numbers, license
 * types, or affiliations are asserted beyond what the brokerage confirmed.
 */
export default function BrokerIdentification({
  tone = "light-surface",
}: BrokerIdentificationProps) {
  const isDark = tone === "dark-surface";
  const label = isDark ? "text-background-300" : "text-foreground-500";
  const body = isDark ? "text-background-200" : "text-foreground-700";
  const strong = isDark ? "text-background-50" : "text-foreground-950";
  const link = isDark
    ? "text-background-100 hover:text-primary-300"
    : "text-foreground-800 hover:text-primary-500";

  return (
    <section
      aria-label="Licensed brokerage identification"
      className="text-sm leading-relaxed"
    >
      <p className={`font-heading font-extrabold text-base tracking-tight ${strong}`}>
        {BROKERAGE.legalName}
      </p>
      <p className={`mt-1 ${body}`}>
        Licensed real estate broker, {BROKERAGE.jurisdiction}
      </p>

      <address className={`not-italic mt-4 ${body}`}>
        <span className="block">{BROKERAGE.addressLine1}</span>
        <span className="block">{BROKERAGE.addressLine2}</span>
      </address>

      <div className="mt-3">
        <a
          href={BROKERAGE.officePhoneHref}
          className={`inline-flex items-center gap-2 font-heading font-bold text-lg ${strong} ${link} transition-colors cursor-pointer`}
        >
          <i className="ri-phone-fill text-[15px]" aria-hidden="true" />
          <span>Office {BROKERAGE.officePhoneDisplay}</span>
        </a>
      </div>

      <p className={`mt-3 text-xs ${label}`}>
        Principal broker: {BROKERAGE.principalBrokerDisplay}. License numbers for the
        brokerage and its agents are available from the office on request and are listed
        on individual agent profiles where provided.
      </p>

      <p className={`mt-3 text-xs ${label}`}>
        <Link
          to="/fair-housing"
          className={`underline underline-offset-2 ${link} transition-colors cursor-pointer`}
        >
          Fair Housing and Equal Housing Opportunity
        </Link>
      </p>
    </section>
  );
}