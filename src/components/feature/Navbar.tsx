import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { NAV_LINKS, CONTACT } from "@/mocks/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [atTop, setAtTop] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
    setMobileMenu(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="px-3 sm:px-5 md:px-8 pt-4 md:pt-6 flex justify-center">
          <div
            className={`pointer-events-auto relative flex items-center rounded-full glass-light soft-glow transition-[max-width,padding,gap] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              atTop
                ? "max-w-[1280px] w-full justify-between gap-2 px-3 sm:px-4 py-2.5"
                : "w-auto gap-1 px-2 py-2"
            }`}
          >
            <Link
              to="/"
              className="flex items-center pl-1.5 pr-3 py-1 rounded-full cursor-pointer shrink-0"
            >
              <Logo variant="dark" size="sm" />
            </Link>

            <div
              className={`hidden md:block w-px h-6 bg-foreground-950/10 mx-1 shrink-0 ${atTop ? "" : "opacity-0"}`}
            />

            <nav className="hidden md:flex items-center shrink-0">
              {NAV_LINKS.map((l) =>
                l.dropdown ? (
                  <div
                    key={l.to}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(l.to)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `flex items-center gap-1 text-[13px] font-medium tracking-tight whitespace-nowrap cursor-pointer transition-colors px-3.5 py-2 rounded-full ${
                          isActive
                            ? "text-foreground-950"
                            : "text-foreground-700 hover:text-foreground-950"
                        }`
                      }
                    >
                      {l.label}
                      <i
                        className={`ri-arrow-down-s-line text-[14px] transition-transform ${openMenu === l.to ? "rotate-180" : ""}`}
                      />
                    </NavLink>
                    {openMenu === l.to && (
                      <div className="absolute left-0 top-full pt-3">
                        <div
                          className={`rounded-2xl glass-light soft-glow p-2 ${
                            l.dropdown.length > 5
                              ? "grid grid-cols-2 gap-1 w-[380px]"
                              : "flex flex-col w-64"
                          }`}
                        >
                          {l.dropdown.map((d) => (
                            <Link
                              key={d.to}
                              to={d.to}
                              className="flex items-center justify-between rounded-xl px-4 py-3 text-[13px] font-medium text-foreground-700 hover:bg-foreground-950/5 hover:text-foreground-950 cursor-pointer transition-colors"
                            >
                              {d.label}
                              <i className="ri-arrow-right-line text-foreground-400" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) =>
                      `text-[13px] font-medium tracking-tight whitespace-nowrap cursor-pointer transition-colors px-3.5 py-2 rounded-full ${
                        isActive
                          ? "text-foreground-950"
                          : "text-foreground-700 hover:text-foreground-950"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ),
              )}
            </nav>

            <div
              className={`hidden lg:flex items-center gap-2 pl-3 pr-3 py-1 rounded-full shrink-0 transition-all duration-500 overflow-hidden ${
                atTop
                  ? "opacity-100 max-w-[220px]"
                  : "opacity-0 max-w-0 px-0 pointer-events-none"
              }`}
            >
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex w-full h-full rounded-full bg-primary-500 opacity-70" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-primary-500" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-foreground-600 font-label whitespace-nowrap">
                {CONTACT.statusLabel}
              </span>
            </div>

            <a
              href={CONTACT.phoneHref}
              data-magnetic
              className="magnetic hidden sm:inline-flex items-center gap-2 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-[13px] px-4 py-2 whitespace-nowrap cursor-pointer transition-all relative overflow-hidden animate-shine shrink-0"
            >
              <i className="ri-phone-fill text-[14px]" />
              <span>Call now</span>
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full cursor-pointer text-foreground-950 hover:bg-foreground-950/5 shrink-0 ml-auto"
              aria-label="Toggle menu"
            >
              <i
                className={
                  open ? "ri-close-line text-lg" : "ri-menu-line text-lg"
                }
              />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-foreground-950/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-20 left-3 right-3 max-h-[70vh] overflow-y-auto rounded-3xl glass-light soft-glow p-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) =>
              l.dropdown ? (
                <div key={l.to}>
                  <button
                    onClick={() =>
                      setMobileMenu(mobileMenu === l.to ? null : l.to)
                    }
                    className="w-full flex items-center justify-between rounded-full hover:bg-foreground-950/5 px-5 py-3.5 text-foreground-800 text-[15px] font-medium cursor-pointer"
                  >
                    {l.label}
                    <i
                      className={`ri-arrow-down-s-line transition-transform ${mobileMenu === l.to ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileMenu === l.to && (
                    <div className="pl-4 flex flex-col">
                      {l.dropdown.map((d) => (
                        <Link
                          key={d.to}
                          to={d.to}
                          className="rounded-full px-5 py-3 text-foreground-600 text-[14px] cursor-pointer"
                        >
                          {d.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={l.to}
                  to={l.to}
                  className="flex items-center justify-between rounded-full hover:bg-foreground-950/5 px-5 py-3.5 text-foreground-800 text-[15px] font-medium cursor-pointer"
                >
                  {l.label}
                  <i className="ri-arrow-right-line text-foreground-400" />
                </Link>
              ),
            )}
            <a
              href={CONTACT.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 text-background-50 font-semibold text-sm px-5 py-3.5 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-phone-fill" /> Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
