import { Link } from "react-router-dom";
import { CONTACT } from "@/mocks/site";

interface CTABandProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  variant?: "red" | "dark";
}

export default function CTABand({
  eyebrow = "Ready when you are",
  title = "Let's talk about your next move.",
  subtitle,
  variant = "red",
}: CTABandProps) {
  const isRed = variant === "red";
  return (
    <section
      className={`relative overflow-hidden ${
        isRed
          ? "bg-primary-500 text-background-50"
          : "bg-foreground-950 text-background-50"
      }`}
    >
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
      <div className="relative z-10 px-6 md:px-10 lg:px-14 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] font-label mb-6 opacity-90">
            <span
              className={`w-2 h-2 rounded-full ${isRed ? "bg-background-50" : "bg-primary-500"}`}
            />
            {eyebrow}
          </div>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed opacity-90">
              {subtitle}
            </p>
          )}
        </div>
        <div className="lg:col-span-5 flex flex-col gap-3">
          <a
            href={CONTACT.phoneHref}
            data-magnetic
            className={`magnetic group inline-flex items-center justify-between gap-3 rounded-full font-semibold text-base px-6 py-5 whitespace-nowrap cursor-pointer transition-all ${
              isRed
                ? "bg-foreground-950 hover:bg-foreground-800 text-background-50"
                : "bg-primary-500 hover:bg-primary-600 text-background-50"
            }`}
          >
            <span className="flex items-center gap-3">
              <i className="ri-phone-fill text-xl" />
              Call {CONTACT.phoneDisplay}
            </span>
            <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform" />
          </a>
          <Link
            to="/contact"
            data-magnetic
            className="magnetic group inline-flex items-center justify-between gap-3 rounded-full border border-background-50/40 hover:bg-background-50 hover:text-foreground-950 font-semibold text-base px-6 py-5 whitespace-nowrap cursor-pointer transition-all"
          >
            <span className="flex items-center gap-3">
              <i className="ri-mail-line text-xl" />
              Send a message
            </span>
            <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
