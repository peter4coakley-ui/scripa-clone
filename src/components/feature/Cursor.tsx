import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom mouse follower: a solid dot with an always-visible ring around it.
 * Elements tagged with [data-cursor-label] turn the cursor into a labeled
 * pill (e.g. "View" over a card, "Showreel" over the hero video).
 * Desktop / fine pointer only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const pill = pillRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !pill || !label) return;

    const dotXY = { x: -100, y: -100 };
    const ringXY = { x: -100, y: -100 };
    let raf = 0;
    let current = "";

    const move = (e: MouseEvent) => {
      dotXY.x = e.clientX;
      dotXY.y = e.clientY;
    };

    const showLabel = (text: string) => {
      label.textContent = text;
      gsap.to(pill, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.3,
        ease: "power3.out",
      });
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });
    };
    const hideLabel = () => {
      gsap.to(pill, {
        autoAlpha: 0,
        scale: 0.6,
        duration: 0.25,
        ease: "power3.in",
      });
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.2 });
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const holder =
        target && target.closest
          ? (target.closest("[data-cursor-label]") as HTMLElement | null)
          : null;
      const text = (holder?.dataset.cursorLabel || "").trim();
      if (text && text !== current) {
        current = text;
        showLabel(text);
      } else if (!text && current) {
        current = "";
        hideLabel();
      }
    };

    const tick = () => {
      ringXY.x += (dotXY.x - ringXY.x) * 0.15;
      ringXY.y += (dotXY.y - ringXY.y) * 0.15;
      dot.style.transform = `translate(${dotXY.x}px, ${dotXY.y}px)`;
      ring.style.transform = `translate(${ringXY.x}px, ${ringXY.y}px)`;
      pill.style.transform = `translate(${dotXY.x}px, ${dotXY.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-3 h-3 rounded-full bg-accent-500 -ml-1.5 -mt-1.5 hidden lg:block"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-9 h-9 rounded-full border-2 border-accent-500 -ml-[18px] -mt-[18px] opacity-80 hidden lg:block"
      />
      <div
        ref={pillRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-primary-500 text-background-50 px-4 py-2 hidden lg:flex items-center justify-center opacity-0 scale-50"
        style={{ visibility: "hidden" }}
      >
        <span
          ref={labelRef}
          className="font-label text-[10px] uppercase tracking-[0.22em] whitespace-nowrap"
        />
      </div>
    </>
  );
}
