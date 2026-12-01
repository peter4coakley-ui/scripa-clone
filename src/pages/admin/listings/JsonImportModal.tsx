interface JsonImportModalProps {
  open: boolean;
  value: string;
  saving: boolean;
  onChange: (value: string) => void;
  onClose: () => void;
  onImport: () => void;
}

export default function JsonImportModal({
  open,
  value,
  saving,
  onChange,
  onClose,
  onImport,
}: JsonImportModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-foreground-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-background-50 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-background-300">
        <div className="flex items-center justify-between pb-4 border-b border-background-300 mb-4">
          <h3 className="text-xl font-heading font-bold text-foreground-950">
            Import Listings JSON
          </h3>
          <button
            onClick={onClose}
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
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="[ { id: 'listing-1', title: '...', category: 'Commercial', ... } ]"
          className="w-full px-3.5 py-2.5 text-xs bg-background-100 rounded-xl border border-background-300 focus:outline-none focus:border-primary-500 font-mono"
        />
        <div className="flex items-center justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-background-300 text-xs font-semibold text-foreground-700"
          >
            Cancel
          </button>
          <button
            onClick={onImport}
            disabled={saving}
            className="px-5 py-2 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 text-xs font-semibold disabled:opacity-60"
          >
            {saving ? "Importing..." : "Import"}
          </button>
        </div>
      </div>
    </div>
  );
}
