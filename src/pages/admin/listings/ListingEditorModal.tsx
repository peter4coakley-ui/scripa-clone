import type { Listing } from "@/mocks/listings";
import { formatPrice } from "@/lib/idx";
import { CONTACT_AGENT_OPTIONS } from "@/mocks/team";

interface ListingEditorProps {
  listing: Listing;
  isCreating: boolean;
  saving: boolean;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  onChange: (listing: Listing) => void;
}

export default function ListingEditorModal({
  listing,
  isCreating,
  saving,
  onSave,
  onCancel,
  onChange,
}: ListingEditorProps) {
  const set = (patch: Partial<Listing>) => onChange({ ...listing, ...patch });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-foreground-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-background-50 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-background-300 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-background-300 mb-6">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-primary-500 font-label font-bold">
              {isCreating ? "New Listing" : `Editing ID: ${listing.id}`}
            </span>
            <h2 className="text-2xl font-heading font-extrabold text-foreground-950 mt-1">
              {isCreating ? "Add Property Listing" : "Update Property Details"}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="w-9 h-9 rounded-full bg-background-200 hover:bg-background-300 flex items-center justify-center text-foreground-700 transition-colors"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground-700 mb-1">
                Property Title / Address *
              </label>
              <input
                type="text"
                required
                value={listing.title || ""}
                onChange={(e) => set({ title: e.target.value })}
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
                value={listing.area || ""}
                onChange={(e) => set({ area: e.target.value })}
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
                value={listing.category}
                onChange={(e) => set({ category: e.target.value })}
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
                value={listing.status || "Available"}
                onChange={(e) => set({ status: e.target.value })}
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
                value={listing.price || ""}
                onChange={(e) =>
                  set({
                    price: e.target.value ? Number(e.target.value) : undefined,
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
                value={listing.sqft || ""}
                onChange={(e) =>
                  set({
                    sqft: e.target.value ? Number(e.target.value) : undefined,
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
                value={listing.beds || ""}
                onChange={(e) =>
                  set({
                    beds: e.target.value ? Number(e.target.value) : undefined,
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
                value={listing.baths || ""}
                onChange={(e) =>
                  set({
                    baths: e.target.value ? Number(e.target.value) : undefined,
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
              value={listing.img || ""}
              onChange={(e) => set({ img: e.target.value })}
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
                value={listing.listingAgent || ""}
                onChange={(e) => set({ listingAgent: e.target.value })}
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
                value={listing.specs.join(", ")}
                onChange={(e) =>
                  set({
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
              value={listing.summary || ""}
              onChange={(e) => set({ summary: e.target.value })}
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
              value={(listing.description || []).join("\n\n")}
              onChange={(e) =>
                set({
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
              onClick={onCancel}
              className="px-5 py-2.5 rounded-full border border-background-300 hover:bg-background-200 text-sm font-semibold text-foreground-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-sm font-semibold tracking-wide shadow-sm transition-all disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
