import { Link } from "react-router-dom";
import type { Listing } from "@/mocks/listings";
import { formatPrice } from "@/lib/idx";

interface ListingRowProps {
  item: Listing;
  saving: boolean;
  onEdit: (listing: Listing) => void;
  onDelete: (id: string) => void;
}

export default function ListingRow({
  item,
  saving,
  onEdit,
  onDelete,
}: ListingRowProps) {
  return (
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
          onClick={() => onEdit(item)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-background-300 bg-background-50 hover:bg-background-200 text-xs font-semibold text-foreground-900 transition-all"
        >
          <i className="ri-edit-line text-sm text-primary-500" />
          Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          disabled={saving}
          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-60"
          title="Delete listing"
        >
          <i className="ri-delete-bin-line text-lg" />
        </button>
      </div>
    </div>
  );
}
