import { Link } from "@tanstack/react-router";
import { useState } from "react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", href: "/commercial-services", caret: true },
  { label: "Listings", href: "/listings", caret: true },
  { label: "About", href: "/about", caret: true },
  { label: "Resources", href: "/resources", caret: true },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="px-3 sm:px-5 md:px-8 pt-4 md:pt-6 flex justify-center">
        <div className="pointer-events-auto relative flex items-center rounded-full bg-white/80 backdrop-blur-md shadow-[0_10px_40px_-18px_rgba(0,0,0,0.35)] border border-black/5 max-w-[1280px] w-full justify-between gap-2 px-3 sm:px-4 py-2.5">
          <Link to="/" className="flex items-center pl-1.5 pr-3 py-1 rounded-full shrink-0">
            <img
              src="https://vibe.filesafe.space/1796099721975765423/assets/475843ed-b811-4df0-89f5-84c7e72a1f20.webp"
              alt="The Scripa Group"
              title="The Scripa Group real estate brokerage"
              className="h-7 w-auto object-contain select-none"
            />
          </Link>
          <div className="hidden md:block w-px h-6 bg-black/10 mx-1 shrink-0" />
          <nav className="hidden md:flex items-center shrink-0">
            {NAV.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-[13px] font-medium tracking-tight whitespace-nowrap px-3.5 py-2 rounded-full text-foreground"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1 text-[13px] font-medium tracking-tight whitespace-nowrap px-3.5 py-2 rounded-full text-foreground/60 hover:text-foreground transition-colors"
                >
                  {item.label}
                  {item.caret && (
                    <span aria-hidden className="text-[10px]">
                      ▾
                    </span>
                  )}
                </a>
              ),
            )}
          </nav>
          <div className="hidden lg:flex items-center gap-2 pl-3 pr-3 py-1 rounded-full shrink-0">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex w-full h-full rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-primary" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/60 font-medium whitespace-nowrap">
              BREWERTON NY - OPEN
            </span>
          </div>
          <a
            href="tel:+13154521200"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-foreground text-background font-semibold text-[13px] px-4 py-2 whitespace-nowrap shrink-0"
          >
            <span aria-hidden>✆</span>
            <span>Call now</span>
          </a>
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-foreground shrink-0"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden mx-3 mt-2 rounded-2xl bg-white/95 backdrop-blur border border-black/5 shadow-lg p-4 pointer-events-auto">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.to ?? item.href}
                className="text-sm font-medium px-3 py-2.5 rounded-lg hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
