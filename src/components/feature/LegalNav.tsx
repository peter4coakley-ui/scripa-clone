import { Link } from "react-router-dom";
import { LEGAL_LINKS } from "@/lib/compliance";

interface LegalNavProps {
  /** Use compact labels in tight layouts. */
  compact?: boolean;
  className?: string;
}

/**
 * Shared legal navigation.
 *
 * Always visible, never behind a toggle or hover-only menu, and reachable by
 * keyboard. Reused by the site footer, the compliance bar, and any IDX wrapper
 * that renders the shared shell.
 */
export default function LegalNav({ compact = false, className = "" }: LegalNavProps) {
  return (
    <nav aria-label="Legal and disclosure pages" className={className}>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {LEGAL_LINKS.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="inline-flex items-center text-xs font-medium text-foreground-700 hover:text-primary-500 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 rounded-sm transition-colors cursor-pointer"
            >
              {compact ? l.shortLabel : l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}