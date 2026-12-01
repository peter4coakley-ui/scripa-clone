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
import { formatPrice, clearIdxMemo } from "@/lib/idx";
import { CONTACT_AGENT_OPTIONS } from "@/mocks/team";

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [jsonImportOpen, setJsonImportOpen] = useState(false);
  const [jsonText, setJsonText] = useState("");

  const refresh = () => {
    const list = getCustomListings();
    setListings(list);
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
    const newId = `listing-custom-${Date.now().toString().slice(-6)}`;
    const fresh: Listing = {
      id: newId,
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
      img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/968b9231-1bd4-4130-89ca-25fac6ff50a7_compressed_Available_445-447-S-Main-Street-1.webp",
      listingAgent: "Joe Scripa",
      officeName: "The Scripa Group",
      source: "manual",
    };
    setEditingListing(fresh);
    setIsCreating(true);
  };

  const handleEdit = (l: Listing) => {
    setEditingListing({ ...l });
    setIsCreating(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this property listing?")) {
      deleteListing(id);
      clearIdxMemo();
      notify("Listing removed.");
      if (editingListing?.id === id) {
        setEditingListing(null);
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingListing) return;

    if (!editingListing.title?.trim() && !editingListing.area?.trim()) {
      alert("Please provide at least a property Title or Area/Address.");
      return;
    }

    // Format price label
    const priceNum = Number(editingListing.price);
    const updated: Listing = {
      ...editingListing,
      price: Number.isFinite(priceNum) && priceNum > 0 ? priceNum : undefined,
      priceLabel: formatPrice(priceNum) || editingListing.priceLabel,
      source: "manual",
    };

    upsertListing(updated);
    clearIdxMemo();
    notify(`Saved "${updated.title || updated.area}" successfully!`);
    setEditingListing(null);
    setIsCreating(false);
  };

  const handleResetDefaults = () => {
    if (
      confirm(
        "Reset all listings back to the default brokerage stock? This will restore mock listings and clear local customizations.",
      )
    ) {
      resetCustomListings();
      clearIdxMemo();
      notify("Listings reset to default stock.");
      setEditingListing(null);
    }
  };

  const handleExportJson = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(listings, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `scripa-listings-${new Date().toISOString().slice(0, 10)}.json`,
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        saveCustomListings(parsed);
        clearIdxMemo();
        setJsonImportOpen(false);
        setJsonText("");
        notify(`Successfully imported ${parsed.length} listings!`);
      } else {
        alert("Invalid JSON format. Expected an array of listing objects.");
      }
    } catch (err) {
      alert("Could not parse JSON. Check syntax.");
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
      {/* Top Banner */}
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
              Listings (PLS), and Development properties. Changes reflect live
              across the entire website instantly.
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-xs font-semibold tracking-wide shadow-sm transition-all"
            >
              <i className="ri-add-line text-base" />+ Add Property
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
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

        {/* Bulk Action Controls */}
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
              title="Download listings as JSON file (sync with Airtable / Sheet)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-background-300 bg-background-50 hover:bg-background-200 text-foreground-700 font-medium transition-colors"
            >
              <i className="ri-download-2-line" />
              Export JSON
            </button>
            <button
              onClick={() => setJsonImportOpen(true)}
              title="Bulk import from JSON"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-background-300 bg-background-50 hover:bg-background-200 text-foreground-700 font-medium transition-colors"
            >
              <i className="ri-upload-2-line" />
              Import JSON
            </button>
            <button
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-medium transition-colors"
            >
              <i className="ri-refresh-line" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Listings Table / Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-6">
        <div className="bg-background-100 rounded-2xl border border-background-300 overflow-hidden shadow-sm">
          <div className="p-4 bg-background-200/50 border-b border-background-300 flex items-center justify-between text-xs text-foreground-600 font-medium">
            <span>
              Showing {filtered.length} of {listings.length} properties
            </span>
            <span className="text-[11px] text-foreground-500">
              Live preview sync active
            </span>
          </div>

          <div className="divide-y divide-background-300">
            {filtered.length === 0 ? (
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
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-background-200/40 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-background-300 shrink-0 relative border border-background-300">
                      {item.img ? (
                        <img
                          src={item.img}
                          alt={item.title || item.area}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-foreground-400">
                          <i className="ri-image-line text-xl" />
                        </div>
                      )}
                      <span className="absolute bottom-1 right-1 text-[9px] px-1.5 py-0.5 rounded bg-foreground-950/80 text-background-50 font-medium">
                        {item.category}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-heading font-bold text-base text-foreground-950 truncate">
                          {item.title || item.area}
                        </h3>
                        {item.status && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary-500/10 text-primary-600 border border-primary-500/20">
                            {item.status}
                          </span>
                        )}
                        {item.source === "manual" && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                            Custom / Pocket
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-foreground-600 mt-1 flex items-center gap-2 truncate">
                        <i className="ri-map-pin-line text-foreground-400" />
                        {item.area}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-700 mt-1.5 font-medium">
                        <span className="text-primary-600 font-bold">
                          {item.priceLabel ||
                            formatPrice(item.price) ||
                            "Inquire for price"}
                        </span>
                        {item.beds ? <span>• {item.beds} Beds</span> : null}
                        {item.baths ? <span>• {item.baths} Baths</span> : null}
                        {item.sqft ? (
                          <span>• {item.sqft.toLocaleString()} Sq Ft</span>
                        ) : null}
                        {item.listingAgent ? (
                          <span className="text-foreground-500">
                            • Agent: {item.listingAgent}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                    <Link
                      to={`/listings/${item.id}`}
                      target="_blank"
                      className="p-2 text-foreground-600 hover:text-primary-600 transition-colors"
                      title="View public detail page"
                    >
                      <i className="ri-eye-line text-lg" />
                    </Link>
                    <button
                      onClick={() => handleEdit(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-background-300 bg-background-50 hover:bg-background-200 text-xs font-semibold text-foreground-900 transition-all"
                    >
                      <i className="ri-edit-line text-sm text-primary-500" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete listing"
                    >
                      <i className="ri-delete-bin-line text-lg" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Edit / Create Property Modal */}
      {editingListing && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-foreground-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background-50 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-background-300 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-background-300 mb-6">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-primary-500 font-label font-bold">
                  {isCreating
                    ? "New Listing"
                    : `Editing ID: ${editingListing.id}`}
                </span>
                <h2 className="text-2xl font-heading font-extrabold text-foreground-950 mt-1">
                  {isCreating
                    ? "Add Property Listing"
                    : "Update Property Details"}
                </h2>
              </div>
              <button
                onClick={() => setEditingListing(null)}
                className="w-9 h-9 rounded-full bg-background-200 hover:bg-background-300 flex items-center justify-center text-foreground-700 transition-colors"
              >
                <i className="ri-close-line text-xl" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Property Title / Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingListing.title || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        title: e.target.value,
                      })
                    }
                    placeholder="e.g. 445-447 S. Main Street"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Town / Market Area *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingListing.area || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        area: e.target.value,
                      })
                    }
                    placeholder="e.g. Brewerton, NY or North Syracuse, NY"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Category
                  </label>
                  <select
                    value={editingListing.category}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        category: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                    <option value="Development">Development</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Status
                  </label>
                  <select
                    value={editingListing.status || "Available"}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        status: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  >
                    <option value="Available">Available</option>
                    <option value="Under Contract">Under Contract</option>
                    <option value="Pending">Pending</option>
                    <option value="Leased">Leased</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    value={editingListing.price || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        price: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="e.g. 450000"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Square Footage
                  </label>
                  <input
                    type="number"
                    value={editingListing.sqft || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        sqft: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="e.g. 2400"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Bedrooms (if residential)
                  </label>
                  <input
                    type="number"
                    value={editingListing.beds || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        beds: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Bathrooms (if residential)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={editingListing.baths || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        baths: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground-700 mb-1">
                  Primary Photo Image URL
                </label>
                <input
                  type="url"
                  value={editingListing.img || ""}
                  onChange={(e) =>
                    setEditingListing({
                      ...editingListing,
                      img: e.target.value,
                    })
                  }
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Listing Agent
                  </label>
                  <select
                    value={editingListing.listingAgent || ""}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        listingAgent: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  >
                    <option value="">Select Agent...</option>
                    {CONTACT_AGENT_OPTIONS.map((agent) => (
                      <option key={agent} value={agent}>
                        {agent}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground-700 mb-1">
                    Tags / Specifications (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editingListing.specs.join(", ")}
                    onChange={(e) =>
                      setEditingListing({
                        ...editingListing,
                        specs: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="e.g. Available, Medical, Business"
                    className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground-700 mb-1">
                  Short Summary
                </label>
                <input
                  type="text"
                  value={editingListing.summary || ""}
                  onChange={(e) =>
                    setEditingListing({
                      ...editingListing,
                      summary: e.target.value,
                    })
                  }
                  placeholder="Single line headline summary for detail page"
                  className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground-700 mb-1">
                  Full Description Paragraphs (separated by double newlines)
                </label>
                <textarea
                  rows={4}
                  value={(editingListing.description || []).join("\n\n")}
                  onChange={(e) =>
                    setEditingListing({
                      ...editingListing,
                      description: e.target.value
                        .split("\n\n")
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Enter detailed property highlights, layout, lease terms..."
                  className="w-full px-3.5 py-2.5 text-sm bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500 font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-background-300">
                <button
                  type="button"
                  onClick={() => setEditingListing(null)}
                  className="px-5 py-2.5 rounded-full border border-background-300 hover:bg-background-200 text-sm font-semibold text-foreground-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-sm font-semibold tracking-wide shadow-sm transition-all"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* JSON Import Modal */}
      {jsonImportOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-foreground-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-background-50 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-background-300">
            <div className="flex items-center justify-between pb-4 border-b border-background-300 mb-4">
              <h3 className="text-xl font-heading font-bold text-foreground-950">
                Import Listings JSON
              </h3>
              <button
                onClick={() => setJsonImportOpen(false)}
                className="w-8 h-8 rounded-full bg-background-200 hover:bg-background-300 flex items-center justify-center text-foreground-700"
              >
                <i className="ri-close-line" />
              </button>
            </div>
            <p className="text-xs text-foreground-600 mb-4">
              Paste an array of listing records exported from Airtable, Google
              Sheets, or a backup file.
            </p>
            <textarea
              rows={10}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder="[ { id: 'listing-1', title: '...', category: 'Commercial', ... } ]"
              className="w-full px-3.5 py-2.5 text-xs bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500 font-mono"
            />
            <div className="flex items-center justify-end gap-3 mt-4">
              <button
                onClick={() => setJsonImportOpen(false)}
                className="px-4 py-2 rounded-full border border-background-300 text-xs font-semibold text-foreground-700"
              >
                Cancel
              </button>
              <button
                onClick={handleImportJson}
                className="px-5 py-2 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-xs font-semibold"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
