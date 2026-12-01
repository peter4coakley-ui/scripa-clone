import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Listing } from "@/mocks/listings";
import {
  getCustomListings,
  upsertListing,
  deleteListing,
  resetCustomListings,
  saveCustomListings,
} from "@/lib/customListings";
import { clearIdxMemo } from "@/lib/idx";
import ListingRow from "./ListingRow";
import ListingEditorModal from "./ListingEditorModal";
import JsonImportModal from "./JsonImportModal";

const DEFAULT_IMG =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/968b9231-1bd4-4130-89ca-25fac6ff50a7_compressed_Available_445-447-S-Main-Street-1.webp";

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [jsonImportOpen, setJsonImportOpen] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const refresh = async () => {
    setLoading(true);
    try {
      setListings(await getCustomListings());
    } catch (e) {
      console.warn("Failed to load listings from Cloud", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Admin Inventory Manager | The Scripa Group";
    refresh();
    const handler = () => refresh();
    window.addEventListener("scripa_listings_updated", handler);
    return () => window.removeEventListener("scripa_listings_updated", handler);
  }, []);

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleCreateNew = () => {
    setEditingListing({
      id: `listing-custom-${Date.now().toString().slice(-6)}`,
      title: "",
      category: "Commercial",
      area: "Central New York, NY",
      specs: ["Available", "Exclusives / PLS"],
      price: 450000,
      priceLabel: "$450,000",
      beds: 0,
      baths: 0,
      sqft: 2500,
      status: "Available",
      summary:
        "Exclusive commercial opportunity represented by The Scripa Group.",
      description: [
        "Private pocket listing offered through The Scripa Group.",
        "Contact our brokerage directly for full floor plans, financial statements, and private tour arrangements.",
      ],
      mapQuery: "Central New York, NY",
      img: DEFAULT_IMG,
      listingAgent: "Joe Scripa",
      officeName: "The Scripa Group",
      source: "manual",
    });
    setIsCreating(true);
  };

  const handleEdit = (l: Listing) => {
    setEditingListing({ ...l });
    setIsCreating(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to remove this property listing?"))
      return;
    setSaving(true);
    try {
      await deleteListing(id);
      clearIdxMemo();
      notify("Listing removed.");
      if (editingListing?.id === id) setEditingListing(null);
    } catch (e) {
      console.warn("Failed to delete listing", e);
      notify("Could not remove listing. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingListing) return;
    if (!editingListing.title?.trim() && !editingListing.area?.trim()) {
      alert("Please provide at least a property Title or Area/Address.");
      return;
    }
    setSaving(true);
    try {
      await upsertListing({ ...editingListing, source: "manual" });
      clearIdxMemo();
      notify(
        `Saved "${editingListing.title || editingListing.area}" successfully!`,
      );
      setEditingListing(null);
      setIsCreating(false);
    } catch (err) {
      console.warn("Failed to save listing", err);
      notify("Could not save listing. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (
      !confirm(
        "Reset all listings back to the default brokerage stock? This will restore mock listings and clear local customizations.",
      )
    )
      return;
    setSaving(true);
    try {
      await resetCustomListings();
      clearIdxMemo();
      notify("Listings reset to default stock.");
      setEditingListing(null);
    } catch (e) {
      console.warn("Failed to reset listings", e);
      notify("Could not reset listings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(listings, null, 2));
    const a = document.createElement("a");
    a.href = dataStr;
    a.download = `scripa-listings-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleImportJson = async () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        alert("Invalid JSON format. Expected an array of listing objects.");
        return;
      }
      setSaving(true);
      await saveCustomListings(parsed);
      clearIdxMemo();
      setJsonImportOpen(false);
      setJsonText("");
      notify(`Successfully imported ${parsed.length} listings!`);
    } catch {
      alert("Could not parse JSON. Check syntax.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = listings.filter((l) => {
    const matchesSearch =
      search === "" ||
      `${l.title ?? ""} ${l.area ?? ""} ${l.id} ${l.category} ${l.listingAgent ?? ""}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesCat =
      filterCategory === "all" ||
      l.category.toLowerCase() === filterCategory.toLowerCase();
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-background-50 text-foreground-950 pt-28 md:pt-36 pb-24 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-background-300">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary-500 font-label font-bold mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse" />
              Brokerage Portal
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight">
              Listings & Inventory Manager
            </h1>
            <p className="mt-1 text-sm text-foreground-600 max-w-2xl">
              Add, edit, or remove public MLS, Commercial Exclusives, Pocket
              Listings (PLS), and Development properties. Changes sync to the
              Cloud database and reflect live across the entire website
              instantly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-background-300 bg-background-100 hover:bg-background-200 text-xs font-semibold tracking-wide transition-colors"
            >
              <i className="ri-external-link-line text-sm" />
              View Public Page
            </Link>
            <button
              onClick={handleCreateNew}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-xs font-semibold tracking-wide shadow-sm transition-all disabled:opacity-60"
            >
              <i className="ri-add-line text-base" />+ Add Property
            </button>
          </div>
        </div>

        {feedback && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 text-sm font-medium flex items-center justify-between">
            <span className="flex items-center gap-2">
              <i className="ri-checkbox-circle-fill text-emerald-600 text-lg" />
              {feedback}
            </span>
            <button
              onClick={() => setFeedback(null)}
              className="text-emerald-700 hover:text-emerald-950"
            >
              <i className="ri-close-line" />
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-background-100 p-4 rounded-2xl border border-background-300">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-400" />
              <input
                type="text"
                placeholder="Search by title, location, agent, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-background-50 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500 text-foreground-900"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3.5 py-2 text-sm bg-background-50 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500 text-foreground-900"
            >
              <option value="all">All Types</option>
              <option value="commercial">Commercial</option>
              <option value="residential">Residential</option>
            </select>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-background-300 bg-background-50 hover:bg-background-200 text-foreground-700 font-medium transition-colors"
            >
              <i className="ri-download-2-line" />
              Export JSON
            </button>
            <button
              onClick={() => setJsonImportOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-background-300 bg-background-50 hover:bg-background-200 text-foreground-700 font-medium transition-colors"
            >
              <i className="ri-upload-2-line" />
              Import JSON
            </button>
            <button
              onClick={handleResetDefaults}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-medium transition-colors disabled:opacity-60"
            >
              <i className="ri-refresh-line" />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-6">
        <div className="bg-background-100 rounded-2xl border border-background-300 overflow-hidden shadow-sm">
          <div className="p-4 bg-background-200/50 border-b border-background-300 flex items-center justify-between text-xs text-foreground-600 font-medium">
            <span>
              {loading
                ? "Loading properties..."
                : `Showing ${filtered.length} of ${listings.length} properties`}
            </span>
            <span className="text-[11px] text-foreground-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
              Cloud sync active
            </span>
          </div>

          <div className="divide-y divide-background-300">
            {loading ? (
              <div className="p-12 text-center text-foreground-500">
                <i className="ri-loader-4-line text-3xl mb-3 block animate-spin opacity-50" />
                <p className="text-sm">Loading listings from Cloud...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center text-foreground-500">
                <i className="ri-home-line text-4xl mb-3 block opacity-40" />
                <p className="font-semibold text-foreground-800">
                  No properties match your filter
                </p>
                <p className="text-xs mt-1">
                  Try clearing your search query or click "+ Add Property".
                </p>
              </div>
            ) : (
              filtered.map((item) => (
                <ListingRow
                  key={item.id}
                  item={item}
                  saving={saving}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {editingListing && (
        <ListingEditorModal
          listing={editingListing}
          isCreating={isCreating}
          saving={saving}
          onSave={handleSave}
          onCancel={() => setEditingListing(null)}
          onChange={setEditingListing}
        />
      )}

      <JsonImportModal
        open={jsonImportOpen}
        value={jsonText}
        saving={saving}
        onChange={setJsonText}
        onClose={() => setJsonImportOpen(false)}
        onImport={handleImportJson}
      />
    </div>
  );
}
