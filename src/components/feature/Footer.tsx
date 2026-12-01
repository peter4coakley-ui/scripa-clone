import { Link } from "react-router-dom";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import NewsletterSignup from "./NewsletterSignup";
import {
  CONTACT,
  FOOTER_SERVICES,
  FOOTER_COMPANY,
  FOOTER_RESOURCES,
} from "@/mocks/site";

export default function Footer() {
  return (
    <footer className="bg-background-100 text-foreground-950 border-t border-background-300">
      <NewsletterSignup />
      <div className="px-6 md:px-10 lg:px-14 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-4">
            <Logo variant="dark" size="md" />
            <p className="mt-6 max-w-xs text-foreground-700 leading-relaxed">
              Commercial and residential real estate brokerage serving Brewerton
              and Central New York.
            </p>
            <div className="mt-6">
              <SocialLinks variant="light" size="sm" />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
              Follow along
            </p>
          </div>

          <nav className="md:col-span-2" aria-label="Services">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label mb-4">
              <Link
                to="/commercial-services"
                className="cursor-pointer hover:text-primary-500 transition-colors"
              >
                Services
              </Link>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Company">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label mb-4">
              <Link
                to="/about"
                className="cursor-pointer hover:text-primary-500 transition-colors"
              >
                Company
              </Link>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COMPANY.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Resources">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label mb-4">
              <Link
                to="/resources"
                className="cursor-pointer hover:text-primary-500 transition-colors"
              >
                Resources
              </Link>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_RESOURCES.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.28em] text-foreground-500 font-label mb-4">
              <Link
                to="/contact"
                className="cursor-pointer hover:text-primary-500 transition-colors"
              >
                Visit us
              </Link>
            </h4>
            <address className="not-italic text-sm text-foreground-700 leading-relaxed">
              {CONTACT.addressLine1}
              <br />
              {CONTACT.addressLine2}
            </address>
            <a
              href={CONTACT.phoneHref}
              className="mt-3 block font-heading font-bold text-lg text-foreground-950 hover:text-primary-500 transition-colors cursor-pointer"
            >
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-1 block text-sm text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer break-all"
            >
              {CONTACT.email}
            </a>
            {/* Equal Housing Opportunity */}
            <img
              src="https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/81e0f8c5-9690-4193-a32d-b8ded0e25bac_compressed_fair-housing-icon.webp"
              alt="Equal Housing Opportunity"
              title="Equal Housing Opportunity"
              className="mt-5 w-16 h-auto"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-background-300">
        <div className="px-6 md:px-10 lg:px-14 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-foreground-600">
            © {new Date().getFullYear()} {CONTACT.brand}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <Link
              to="/"
              className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
            >
              Home
            </Link>
            <Link
              to="/standardized-operating-procedure"
              className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
            >
              Standardized Operating Procedure
            </Link>
            <Link
              to="/about"
              className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-background-200/60 border-t border-background-300">
        <div className="px-6 md:px-10 lg:px-14 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <Link
              to="/admin/listings"
              className="inline-flex items-center gap-1.5 text-foreground-600 hover:text-primary-500 transition-colors cursor-pointer"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i
                  className="ri-settings-4-line text-[13px] text-primary-500"
                  aria-hidden="true"
                ></i>
              </span>
              Listing Manager
            </Link>
            <span
              className="hidden sm:block w-px h-3 bg-background-400"
              aria-hidden="true"
            ></span>
            <a
              href="https://app.nocoos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-600 hover:text-primary-500 transition-colors cursor-pointer"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i
                  className="ri-lock-2-line text-[13px]"
                  aria-hidden="true"
                ></i>
              </span>
              Admin Login
            </a>
            <span
              className="hidden sm:block w-px h-3 bg-background-400"
              aria-hidden="true"
            ></span>
            <a
              href="https://nocoos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-600 hover:text-primary-500 transition-colors cursor-pointer"
            >
              Built on
              <span className="font-heading font-extrabold tracking-tight text-foreground-900">
                NOCO<span className="text-primary-500 ml-[3px]">OS</span>
              </span>
            </a>
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-foreground-400 font-label">
            Serving Central New York
          </p>
        </div>
      </div>
    </footer>
  );
}
