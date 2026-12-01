import { useRef, useState, type MouseEvent } from "react";

interface FilmPlayerProps {
  poster: string;
  video: string;
  title: string;
  eyebrow: string;
  duration: string;
  location: string;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function FilmPlayer({
  poster,
  video,
  title,
  eyebrow,
  duration,
  location,
}: FilmPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);

  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const seek = (event: MouseEvent<HTMLButtonElement>) => {
    const el = videoRef.current;
    if (!el || !total) return;
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - box.left) / box.width),
    );
    el.currentTime = ratio * total;
    setCurrent(ratio * total);
  };

  const goFullscreen = () => {
    const el = frameRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
      return;
    }
    el.requestFullscreen?.().catch(() => undefined);
  };

  return (
    <div
      ref={frameRef}
      className="relative w-full aspect-video max-h-[78vh] rounded-[28px] md:rounded-[36px] overflow-hidden bg-foreground-900 ring-1 ring-background-50/15 group"
    >
      <video
        ref={videoRef}
        src={video}
        poster={poster}
        playsInline
        muted={muted}
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setTotal(e.currentTarget.duration)}
      />

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-foreground-950/80 via-foreground-950/10 to-foreground-950/40" />

      <div className="absolute top-4 left-4 md:top-6 md:left-6 flex flex-wrap items-center gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] font-label text-background-50">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
          {eyebrow}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-2 text-[10px] uppercase tracking-[0.22em] font-label text-background-100">
          <i className="ri-time-line text-[12px]" />
          {duration}
        </span>
      </div>

      <div className="absolute top-4 right-4 md:top-6 md:right-6 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-2 text-[10px] uppercase tracking-[0.22em] font-label text-background-100">
          <i className="ri-map-pin-line text-[12px]" />
          {location}
        </span>
      </div>

      {!playing && (
        <button
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-5 cursor-pointer"
        >
          <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-background-50/95 text-foreground-950 flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:scale-105">
            <i className="ri-play-fill text-3xl md:text-4xl ml-1" />
          </span>
          <span className="px-6 text-center">
            <span className="block font-heading font-extrabold text-xl md:text-3xl tracking-[-0.02em] text-background-50">
              {title}
            </span>
            <span className="mt-2 block text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-background-200 font-label">
              Press play
            </span>
          </span>
        </button>
      )}

      <div className="absolute bottom-0 left-0 right-0 px-4 md:px-6 pb-4 md:pb-5 pt-8">
        <button
          type="button"
          aria-label="Seek through the film"
          onClick={seek}
          className="relative block w-full h-1.5 rounded-full bg-background-50/25 cursor-pointer group/bar"
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-primary-500"
            style={{ width: `${pct}%` }}
          />
          <span
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-background-50 opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none"
            style={{ left: `${pct}%` }}
          />
        </button>

        <div className="mt-3 flex items-center justify-between gap-3 text-background-50">
          <div className="flex items-center gap-1.5">
            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause film" : "Play film"}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-background-50/15 cursor-pointer transition-colors"
            >
              <i
                className={
                  playing ? "ri-pause-fill text-lg" : "ri-play-fill text-lg"
                }
              />
            </button>
            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute film" : "Mute film"}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-background-50/15 cursor-pointer transition-colors"
            >
              <i
                className={
                  muted
                    ? "ri-volume-mute-line text-lg"
                    : "ri-volume-up-line text-lg"
                }
              />
            </button>
            <span className="ml-1 text-[11px] font-label tabular-nums text-background-200">
              {formatTime(current)} / {formatTime(total) || duration}
            </span>
          </div>

          <button
            onClick={goFullscreen}
            aria-label="Toggle fullscreen"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-background-50/15 cursor-pointer transition-colors"
          >
            <i className="ri-fullscreen-line text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
