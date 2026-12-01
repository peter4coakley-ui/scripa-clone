import { useEffect, useRef } from "react";

/** Hairline red bar at the very top that fills as you scroll down the page. */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const progress = max > 0 ? el.scrollTop / max : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px]">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-primary-500"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
