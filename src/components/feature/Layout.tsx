import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ComplianceBar from "./ComplianceBar";
import Cursor from "./Cursor";
import RouteTransition from "./RouteTransition";
import ScrollProgress from "./ScrollProgress";
import CustomScrollbar from "./CustomScrollbar";
import StructuredData from "./StructuredData";
import useRouteSeo from "@/hooks/useRouteSeo";
import { CONTACT } from "@/mocks/site";
import { initSmoothScroll, scrollToTop } from "@/lib/smoothScroll";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  // Central head manager: title, description, keywords, canonical, social tags.
  useRouteSeo();

  // Boot the momentum smooth-scroll once.
  useEffect(() => {
    initSmoothScroll();
  }, []);

  // Reset to top on every route change.
  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  // Magnetic pull on elements tagged with [data-magnetic].
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = els.map((el) => {
      const strength = Number(el.dataset.magnetic) || 0.3;
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
      };
      const onLeave = () => {
        el.style.transform = "";
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
        el.style.transform = "";
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [location.pathname]);

  return (
    <div className="relative bg-background-50 text-foreground-950 font-body min-h-screen flex flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <Cursor />
      <CustomScrollbar />
      <RouteTransition />
      <ScrollProgress />
      <StructuredData />
      <Navbar />
      <main className="flex-1">{children}</main>
      <ComplianceBar />
      <Footer />

      {/* Mobile sticky call bar */}
      <a
        href={CONTACT.phoneHref}
        aria-label={`Call The Scripa Group on ${CONTACT.phoneDisplay}`}
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden min-h-[3.5rem] pb-[env(safe-area-inset-bottom)] bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
      >
        <i className="ri-phone-fill text-lg" />
        Call {CONTACT.phoneDisplay}
      </a>
    </div>
  );
}