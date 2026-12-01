import { useCallback, useEffect, useState } from "react";

interface ListingGalleryProps {
  photos: string[];
  name: string;
  area: string;
}

export default function ListingGallery({
  photos,
  name,
  area,
}: ListingGalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // The lead photo already fills the hero, so the gallery carries the rest of the set.
  const gallery = photos.slice(1);
  const total = gallery.length;

  const show = useCallback(
    (next: number) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight")
        setIndex((current) => (current + 1) % total);
      if (event.key === "ArrowLeft")
        setIndex((current) => (current - 1 + total) % total);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, total]);

  if (total < 1) return null;

  const sidePhotos = gallery.slice(1, 5);
  const openAt = (position: number) => {
    setIndex(position);
    setOpen(true);
  };

  return (
    <section className="bg-background-50 pt-10 md:pt-12 pb-16 md:pb-20">
      <div className="px-6 md:px-10 lg:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Photography
            </div>
            <h2 className="mt-4 font-heading font-extrabold text-2xl md:text-4xl tracking-[-0.035em] text-foreground-950">
              Every angle of this property
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openAt(0)}
            className="group inline-flex items-center gap-2 rounded-full border border-foreground-300 hover:border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-900 font-semibold text-xs px-4 py-2.5 whitespace-nowrap cursor-pointer transition-all self-start sm:self-auto"
          >
            <i className="ri-image-line" aria-hidden="true" />
            {photos.length} photos
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <button
            type="button"
            onClick={() => openAt(0)}
            aria-label={`Open photo gallery for ${name}`}
            className="group relative lg:col-span-8 w-full aspect-[16/11] md:aspect-[16/9] overflow-hidden rounded-[24px] bg-background-200 cursor-pointer"
          >
            <img
              src={gallery[0]}
              alt={`${name} in ${area}`}
              title={`${name} - property photo, The Scripa Group`}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground-950/70 to-transparent" />
            <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-background-50/95 text-foreground-950 font-semibold text-xs px-4 py-2.5">
              <i className="ri-zoom-in-line" aria-hidden="true" />
              View all {photos.length}
            </span>
          </button>

          {sidePhotos.length > 0 && (
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 content-start">
              {sidePhotos.map((photo, position) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => openAt(position + 1)}
                  aria-label={`Open photo ${position + 2} of ${total}`}
                  className="group relative w-full aspect-[4/3] lg:aspect-square overflow-hidden rounded-[18px] bg-background-200 cursor-pointer"
                >
                  <img
                    src={photo}
                    alt={`${name} in ${area}, photo ${position + 2}`}
                    title={`${name} - property photo, The Scripa Group`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {position === sidePhotos.length - 1 && total > 5 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-foreground-950/65 text-background-50 font-heading font-bold text-lg">
                      +{total - 5}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[120] bg-foreground-950/95 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery for ${name}`}
        >
          <div className="flex items-center justify-between gap-4 px-4 md:px-8 py-4 text-background-50">
            <div className="min-w-0">
              <p className="font-heading font-bold text-sm md:text-base truncate">
                {name}
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-background-400 font-label">
                {index + 1} / {total}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close photo gallery"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-background-50/10 hover:bg-primary-500 transition-colors cursor-pointer shrink-0"
            >
              <i className="ri-close-line text-xl" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 md:px-16 pb-2">
            <img
              src={gallery[index]}
              alt={`${name} in ${area}, photo ${index + 1}`}
              title={`${name} - property photo, The Scripa Group`}
              className="max-h-full max-w-full object-contain rounded-[16px]"
            />

            <button
              type="button"
              onClick={() => show(index - 1)}
              aria-label="Previous photo"
              className="absolute left-2 md:left-6 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-background-50/10 hover:bg-primary-500 text-background-50 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-s-line text-2xl" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              aria-label="Next photo"
              className="absolute right-2 md:right-6 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-background-50/10 hover:bg-primary-500 text-background-50 transition-colors cursor-pointer"
            >
              <i
                className="ri-arrow-right-s-line text-2xl"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="px-4 md:px-8 py-4 overflow-x-auto">
            <div className="flex items-center gap-2 justify-start md:justify-center">
              {gallery.map((photo, position) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => show(position)}
                  aria-label={`Show photo ${position + 1}`}
                  className={`w-16 h-12 md:w-20 md:h-14 shrink-0 overflow-hidden rounded-lg cursor-pointer transition-all ${
                    position === index
                      ? "ring-2 ring-primary-500 opacity-100"
                      : "opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={photo}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
