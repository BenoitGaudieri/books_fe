export interface FilterState {
	search: string;
	selectedGenres: string[];
	selectedAuthors: string[];
	yearRange: [number, number];
	ratingRange: [number, number];
	sortBy: string;
	sortOrder: "asc" | "desc";
	viewMode: "grid" | "list" | "table";
}

export interface FilterOption {
	value: string;
	label: string;
	count?: number;
}
