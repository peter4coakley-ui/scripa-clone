import { useEffect, useRef, useState } from "react";

interface VideoLightboxProps {
  title: string;
  category: string;
  duration: string;
  location: string;
  video: string;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function VideoLightbox({
  title,
  category,
  duration,
  location,
  video,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: VideoLightboxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (el) el.play().catch(() => undefined);
  }, [video]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-foreground-950/92 backdrop-blur-md flex items-center justify-center px-4 py-6 md:px-10"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-5xl"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-label text-background-300">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
              {category}
              <span className="text-background-500">/</span>
              {String(index + 1).padStart(2, "0")} of{" "}
              {String(total).padStart(2, "0")}
            </div>
            <h2 className="mt-2 font-heading font-extrabold text-xl md:text-2xl tracking-[-0.02em] text-background-50 truncate">
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close player"
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full glass-dark text-background-50 hover:bg-background-50/15 cursor-pointer transition-colors"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <div className="relative w-full aspect-video rounded-[20px] md:rounded-[28px] overflow-hidden bg-foreground-900 ring-1 ring-background-50/15">
          <video
            ref={videoRef}
            src={video}
            controls
            playsInline
            muted={muted}
            preload="auto"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-label text-background-300">
            <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-2">
              <i className="ri-time-line text-[12px]" />
              {duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-2">
              <i className="ri-map-pin-line text-[12px]" />
              {location}
            </span>
            <button
              onClick={toggleMute}
              className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-2 cursor-pointer hover:bg-background-50/15 transition-colors"
            >
              <i
                className={
                  muted
                    ? "ri-volume-mute-line text-[12px]"
                    : "ri-volume-up-line text-[12px]"
                }
              />
              {muted ? "Sound off" : "Sound on"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              aria-label="Previous film"
              className="w-10 h-10 flex items-center justify-center rounded-full glass-dark text-background-50 hover:bg-background-50/15 cursor-pointer transition-colors"
            >
              <i className="ri-arrow-left-line" />
            </button>
            <button
              onClick={onNext}
              aria-label="Next film"
              className="w-10 h-10 flex items-center justify-center rounded-full glass-dark text-background-50 hover:bg-background-50/15 cursor-pointer transition-colors"
            >
              <i className="ri-arrow-right-line" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
