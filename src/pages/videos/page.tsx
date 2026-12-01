import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CTABand from "@/components/feature/CTABand";
import useScrollReveal from "@/hooks/useScrollReveal";
import { FEATURED_FILM, VIDEO_CATEGORIES, VIDEOS } from "@/mocks/videos";
import FilmPlayer from "@/pages/videos/components/FilmPlayer";
import VideoFilters from "@/pages/videos/components/VideoFilters";
import VideoCard from "@/pages/videos/components/VideoCard";
import VideoLightbox from "@/pages/videos/components/VideoLightbox";

export default function VideosPage() {
  const revealRef = useScrollReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState("All films");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Films + Video Tours | The Scripa Group, Brewerton NY";
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { "All films": VIDEOS.length };
    VIDEOS.forEach((item) => {
      map[item.category] = (map[item.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === "All films"
        ? VIDEOS
        : VIDEOS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const openIndex = filtered.findIndex((item) => item.id === openId);
  const activeFilm = openIndex >= 0 ? filtered[openIndex] : null;

  const step = (direction: number) => {
    if (openIndex < 0) return;
    const nextIndex =
      (openIndex + direction + filtered.length) % filtered.length;
    setOpenId(filtered[nextIndex].id);
  };

  return (
    <div ref={revealRef}>
      <section className="relative overflow-hidden bg-foreground-950 text-background-50 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="absolute inset-0 grain-overlay opacity-25 pointer-events-none" />
        <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-primary-500/20 blur-[140px] pointer-events-none" />

        <div className="relative z-10 px-6 md:px-10 lg:px-14">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-background-200 font-label mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            Scripa Films
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1 className="lg:col-span-8 font-heading font-extrabold text-[44px] sm:text-6xl lg:text-7xl xl:text-[92px] leading-[0.95] tracking-[-0.04em]">
              Every property
              <br />
              has a <span className="text-accent-500">film.</span>
            </h1>
            <div className="lg:col-span-4">
              <p className="text-background-200 text-base md:text-lg leading-relaxed max-w-sm">
                Listing tours, market reads, and the people behind the deals.
                Shot on location across Central New York.
              </p>
              <a
                href="#film-library"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-background-50 hover:bg-background-200 text-foreground-950 font-semibold text-[14px] px-5 py-3.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                <i className="ri-play-list-2-line text-primary-500" />
                Browse the film library
                <i className="ri-arrow-down-line" />
              </a>
            </div>
          </div>

          <div data-reveal className="mt-10 md:mt-14">
            <FilmPlayer
              poster={FEATURED_FILM.poster}
              video={FEATURED_FILM.video}
              title={FEATURED_FILM.title}
              eyebrow="Now playing"
              duration={FEATURED_FILM.duration}
              location={FEATURED_FILM.location}
            />
          </div>

          <div
            data-reveal
            className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-background-50/15 pt-6"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.22em] font-label text-background-300">
              <span className="inline-flex items-center gap-2">
                <i className="ri-movie-2-line text-primary-400 text-[14px]" />
                {VIDEOS.length + 1} films
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="ri-4k-line text-primary-400 text-[14px]" />
                Shot in 4K
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="ri-refresh-line text-primary-400 text-[14px]" />
                New drops monthly
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.22em] font-label text-background-400">
              {FEATURED_FILM.title}
            </span>
          </div>
        </div>
      </section>

      <section
        id="film-library"
        className="bg-background-100 py-20 md:py-28 scroll-mt-24"
      >
        <div className="px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div
                data-reveal
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Film library
              </div>
              <h2
                data-reveal
                className="font-heading font-extrabold text-4xl md:text-6xl tracking-[-0.035em] leading-[1] text-foreground-950"
              >
                Press play on
                <br />
                <span className="text-primary-500">the portfolio.</span>
              </h2>
            </div>
            <p
              data-reveal
              className="text-foreground-600 max-w-xs leading-relaxed"
            >
              Tours, market briefs, and quick introductions. Everything is under
              five minutes.
            </p>
          </div>

          <div data-reveal className="mb-10">
            <VideoFilters
              categories={VIDEO_CATEGORIES}
              active={activeCategory}
              counts={counts}
              onChange={setActiveCategory}
            />
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, i) => (
                <div key={item.id} data-reveal data-delay={(i % 3) * 0.08}>
                  <VideoCard
                    title={item.title}
                    category={item.category}
                    duration={item.duration}
                    location={item.location}
                    poster={item.poster}
                    onOpen={() => setOpenId(item.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              data-reveal
              className="rounded-[28px] border border-background-200 bg-background-50 px-6 py-16 text-center"
            >
              <span className="mx-auto w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                <i className="ri-film-line text-2xl" />
              </span>
              <h3 className="mt-5 font-heading font-bold text-2xl text-foreground-950">
                No films in this category yet
              </h3>
              <p className="mt-2 text-foreground-700 max-w-md mx-auto">
                We are shooting new footage now. Check back soon or pick another
                category.
              </p>
            </div>
          )}

          <div
            data-reveal
            className="mt-12 rounded-[28px] bg-foreground-950 text-background-50 px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div>
              <div className="text-[10px] uppercase tracking-[0.28em] font-label text-background-300 mb-3">
                Want your property on film?
              </div>
              <h3 className="font-heading font-extrabold text-2xl md:text-3xl tracking-[-0.02em]">
                We shoot every listing. Yours included.
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-colors self-start md:self-auto"
            >
              <i className="ri-vidicon-line" />
              Request a shoot
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        variant="red"
        eyebrow="Watch, then call"
        title="Saw something you like?"
        subtitle="Tell us the property and we will get you inside it this week."
      />

      {activeFilm && (
        <VideoLightbox
          title={activeFilm.title}
          category={activeFilm.category}
          duration={activeFilm.duration}
          location={activeFilm.location}
          video={activeFilm.video}
          index={openIndex}
          total={filtered.length}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </div>
  );
}
