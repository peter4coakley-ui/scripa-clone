import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useScrollReveal from "@/hooks/useScrollReveal";
import useIdxListings from "@/hooks/useIdxListings";
import ListingGrid from "@/components/feature/ListingGrid";
import CTABand from "@/components/feature/CTABand";
import ListingDetailHero from "@/pages/listing-detail/components/ListingDetailHero";
import ListingGallery from "@/pages/listing-detail/components/ListingGallery";
import ListingOverview from "@/pages/listing-detail/components/ListingOverview";
import ListingMoreInfo from "@/pages/listing-detail/components/ListingMoreInfo";
import { LISTINGS } from "@/mocks/listings";
import { combineInventory } from "@/lib/listingSources";
import { listingTitle } from "@/lib/listing";
import { loadListingPhotos } from "@/lib/idx";

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const ref = useScrollReveal<HTMLDivElement>();
  const { listings, loading } = useIdxListings();

  const inventory = combineInventory(listings);
  const listing = inventory.find((l) => l.id === id) ?? LISTINGS.find((l) => l.id === id);

  const [photos, setPhotos] = useState<string[]>([]);
  const photoSource = listing?.detailPath ?? "";
  const listingKey = listing?.id ?? "";

  useEffect(() => {
    if (!listingKey || !photoSource) {
      setPhotos([]);
      return undefined;
    }

    let active = true;
    setPhotos([]);

    loadListingPhotos(listingKey, photoSource)
      .then((result) => {
        if (active) setPhotos(result);
      })
      .catch(() => {
        if (active) setPhotos([]);
      });

    return () => {
      active = false;
    };
  }, [listingKey, photoSource]);

  useEffect(() => {
    document.title = listing
      ? `${listingTitle(listing)} | ${listing.category} Property, The Scripa Group`
      : "Listing | The Scripa Group";
  }, [listing]);

  if (!listing && loading) {
    return (
      <section className="bg-background-50 px-6 md:px-10 lg:px-14 pt-36 md:pt-44 pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto">
          <div className="h-4 w-40 rounded bg-background-200 animate-pulse" />
          <div className="mt-6 h-12 w-3/4 rounded bg-background-200 animate-pulse" />
          <div className="mt-10 aspect-[16/9] w-full rounded-[28px] bg-background-200 animate-pulse" />
        </div>
      </section>
    );
  }

  if (!listing) {
    return (
      <section className="bg-background-50 px-6 md:px-10 lg:px-14 pt-36 md:pt-44 pb-24 md:pb-32">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            Listing not found
          </div>
          <h1 className="mt-5 font-heading font-extrabold text-4xl md:text-6xl tracking-[-0.035em] leading-[1] text-foreground-950">
            This property is no longer on the page.
          </h1>
          <p className="mt-6 text-foreground-700 leading-relaxed">
            It may have closed or come off the market. Browse what is active now, or call the
            office and we will tell you what is moving.
          </p>
          <Link
            to="/listings"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
          >
            Back to all listings
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  const pool = inventory.length > 0 ? inventory : LISTINGS;
  const others = pool.filter((l) => l.id !== listing.id && !l.comingSoon);
  const sameType = others.filter((l) => l.category === listing.category);
  const related = (sameType.length > 0 ? sameType : others).slice(0, 3);

  return (
    <div ref={ref}>
      <ListingDetailHero listing={listing} />
      <ListingGallery photos={photos} name={listingTitle(listing)} area={listing.area} />
      <ListingOverview listing={listing} />
      <ListingMoreInfo listing={listing} />

      {related.length > 0 && (
        <section className="bg-background-100 py-20 md:py-28">
          <div className="px-6 md:px-10 lg:px-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-4">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                  Keep looking
                </div>
                <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
                  More properties
                </h2>
              </div>
              <Link
                to="/listings"
                className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all self-start sm:self-auto"
              >
                All listings
                <i
                  className="ri-arrow-right-line transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <ListingGrid items={related} />
          </div>
        </section>
      )}

      <CTABand
        variant="red"
        eyebrow="Questions on this one"
        title="Want the full property file?"
      />
    </div>
  );
}