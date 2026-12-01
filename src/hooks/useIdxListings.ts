import { useCallback, useEffect, useState } from "react";
import {
  loadIdxListings,
  EMPTY_FEED,
  clearIdxMemo,
  type IdxVerification,
} from "@/lib/idx";
import type { Listing } from "@/mocks/listings";

export interface UseIdxListingsResult {
  listings: Listing[];
  /** Verified active residential inventory owned by the brokerage. */
  featured: Listing[];
  loading: boolean;
  error: boolean;
  configured: boolean;
  isEmpty: boolean;
  verification: IdxVerification;
  reload: () => void;
}

/**
 * Loads the verified brokerage feed once per session and shares it between the
 * homepage, listings page, showroom and property pages.
 */
export default function useIdxListings(): UseIdxListingsResult {
  const [listings, setListings] = useState<Listing[]>(EMPTY_FEED.listings);
  const [featured, setFeatured] = useState<Listing[]>(EMPTY_FEED.featured);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [verification, setVerification] = useState<IdxVerification>(
    EMPTY_FEED.verification,
  );
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);

    loadIdxListings(nonce > 0)
      .then((feed) => {
        if (cancelled) return;
        setListings(feed.listings);
        setFeatured(feed.featured);
        setConfigured(feed.configured);
        setVerification(feed.verification);
      })
      .catch(() => {
        if (cancelled) return;
        setListings([]);
        setFeatured([]);
        setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const handleCustomUpdate = () => {
      clearIdxMemo();
      setNonce((v) => v + 1);
    };

    window.addEventListener("scripa_listings_updated", handleCustomUpdate);

    return () => {
      cancelled = true;
      window.removeEventListener("scripa_listings_updated", handleCustomUpdate);
    };
  }, [nonce]);

  const reload = useCallback(() => {
    clearIdxMemo();
    setNonce((value) => value + 1);
  }, []);

  return {
    listings,
    featured,
    loading,
    error,
    configured,
    isEmpty: !loading && listings.length === 0 && featured.length === 0,
    verification,
    reload,
  };
}
