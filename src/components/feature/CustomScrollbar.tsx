import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/smoothScroll";

/**
 * Native scrollbars are painted by the OS, so they always force the system
 * arrow cursor back and break the custom dot + ring. This renders a thin
 * page-level scroll rail instead: the custom cursor stays visible over it,
 * and the thumb can still be dragged or the track clicked to jump.
 * Desktop / fine pointer only. Native scrolling is untouched on touch devices.
 */

const TRACK_WIDTH = 10;
const THUMB_INSET = 2;
const MIN_THUMB = 44;

interface DragState {
  startY: number;
  startScroll: number;
  maxScroll: number;
  range: number;
}

export default function CustomScrollbar() {
  const [enabled, setEnabled] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef({ height: 0 });
  const dragRef = useRef<DragState | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches)
      return;
    setEnabled(true);
  }, []);

  const measure = useCallback(() => {
    const thumb = thumbRef.current;
    if (!thumb) return;

    const viewport = window.innerHeight;
    const total = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    );
    const maxScroll = total - viewport;

    if (maxScroll < 8) {
      setScrollable(false);
      return;
    }

    const rail = viewport - THUMB_INSET * 2;
    const height = Math.max(MIN_THUMB, Math.round((viewport / total) * rail));
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const top = THUMB_INSET + progress * (rail - height);

    sizeRef.current = { height };
    thumb.style.height = `${height}px`;
    thumb.style.transform = `translateY(${Math.round(top)}px)`;
    setScrollable(true);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    measure();

    const lenis = getLenis();
    const onScroll = () => measure();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    lenis?.on("scroll", onScroll);

    const observer = new ResizeObserver(() => measure());
    observer.observe(document.body);
    const raf = requestAnimationFrame(() => measure());
    const timer = window.setTimeout(() => measure(), 400);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lenis?.off("scroll", onScroll);
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [enabled, measure]);

  // Re-measure whenever the route swaps content in.
  useEffect(() => {
    if (!enabled) return undefined;
    const timer = window.setTimeout(() => measure(), 250);
    return () => window.clearTimeout(timer);
  }, [enabled, measure]);

  const scrollTo = useCallback((y: number) => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(y, { immediate: true });
      return;
    }
    window.scrollTo(0, y);
  }, []);

  const handleThumbDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const total = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    );
    dragRef.current = {
      startY: event.clientY,
      startScroll: window.scrollY,
      maxScroll: Math.max(1, total - window.innerHeight),
      range: Math.max(
        1,
        window.innerHeight - THUMB_INSET * 2 - sizeRef.current.height,
      ),
    };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return undefined;

    const onMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const delta = event.clientY - drag.startY;
      const next = drag.startScroll + (delta / drag.range) * drag.maxScroll;
      scrollTo(Math.min(drag.maxScroll, Math.max(0, next)));
    };
    const onUp = () => {
      dragRef.current = null;
      setDragging(false);
      measure();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging, measure, scrollTo]);

  const handleTrackDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target === thumbRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const total = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    );
    const maxScroll = Math.max(1, total - window.innerHeight);
    const rail = rect.height - THUMB_INSET * 2;
    const height = sizeRef.current.height;
    const clickY = event.clientY - rect.top - THUMB_INSET - height / 2;
    const progress = Math.min(
      1,
      Math.max(0, clickY / Math.max(1, rail - height)),
    );
    scrollTo(progress * maxScroll);
  };

  if (!enabled) return null;

  return (
    <div
      ref={trackRef}
      onPointerDown={handleTrackDown}
      role="presentation"
      aria-hidden="true"
      className={`hidden lg:block fixed top-0 right-0 h-screen z-[9000] transition-opacity duration-300 ${
        scrollable ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ width: TRACK_WIDTH }}
    >
      <div
        ref={thumbRef}
        onPointerDown={handleThumbDown}
        className={`absolute left-0 top-0 w-full rounded-full transition-colors duration-200 ${
          dragging
            ? "bg-primary-500"
            : "bg-foreground-900/70 hover:bg-primary-500"
        }`}
        style={{ touchAction: "none" }}
      />
    </div>
  );
}
