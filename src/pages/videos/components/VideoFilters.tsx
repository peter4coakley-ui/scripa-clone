interface VideoFiltersProps {
  categories: string[];
  active: string;
  counts: Record<string, number>;
  onChange: (category: string) => void;
}

export default function VideoFilters({
  categories,
  active,
  counts,
  onChange,
}: VideoFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-semibold tracking-tight whitespace-nowrap cursor-pointer transition-all border ${
              isActive
                ? "bg-foreground-950 text-background-50 border-foreground-950"
                : "bg-background-50 text-foreground-700 border-background-300 hover:border-foreground-950 hover:text-foreground-950"
            }`}
          >
            {category}
            <span
              className={`text-[10px] tabular-nums font-label ${
                isActive ? "text-background-300" : "text-foreground-400"
              }`}
            >
              {counts[category] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
