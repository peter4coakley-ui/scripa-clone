interface VideoCardProps {
  title: string;
  category: string;
  duration: string;
  location: string;
  poster: string;
  onOpen: () => void;
}

export default function VideoCard({
  title,
  category,
  duration,
  location,
  poster,
  onOpen,
}: VideoCardProps) {
  return (
    <article className="group">
      <button
        onClick={onOpen}
        aria-label={`Watch ${title}`}
        className="block w-full text-left cursor-pointer rounded-[24px] overflow-hidden bg-background-50 border border-background-200 card-lift media-zoom"
      >
        <div className="relative w-full aspect-video overflow-hidden bg-foreground-900">
          <img
            src={poster}
            alt={`${title} film still`}
            title={`${title} video tour`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/75 via-foreground-950/10 to-transparent" />

          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full glass-dark px-2.5 py-1.5 text-[9px] uppercase tracking-[0.2em] font-label text-background-50">
            <i className="ri-film-line text-[11px]" />
            {category}
          </span>

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-foreground-950/80 px-2.5 py-1 text-[10px] font-label tabular-nums text-background-50">
            <i className="ri-time-line text-[11px]" />
            {duration}
          </span>

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-background-50/95 text-foreground-950 flex items-center justify-center scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
              <i className="ri-play-fill text-2xl ml-0.5" />
            </span>
          </span>
        </div>

        <div className="px-5 pt-5 pb-6">
          <h3 className="font-heading font-bold text-lg md:text-xl leading-snug tracking-[-0.01em] text-foreground-950 group-hover:text-primary-600 transition-colors">
            {title}
          </h3>
          <div className="mt-3 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] font-label text-foreground-500">
            <span className="inline-flex items-center gap-1.5">
              <i className="ri-map-pin-line text-[13px]" />
              {location}
            </span>
            <span className="inline-flex items-center gap-1 text-foreground-950 group-hover:text-primary-600 transition-colors">
              Watch
              <i className="ri-arrow-right-up-line text-[13px]" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
