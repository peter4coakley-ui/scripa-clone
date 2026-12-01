export interface PropertyFilters {
  keyword: string;
  type: string;
  location: string;
}

export const DEFAULT_FILTERS: PropertyFilters = {
  keyword: "",
  type: "all",
  location: "all",
};

export const isFiltered = (filters: PropertyFilters) =>
  filters.keyword.trim() !== "" ||
  filters.type !== "all" ||
  filters.location !== "all";
