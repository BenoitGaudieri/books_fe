export interface ApiResponse<T = any> {
	success: boolean;
	data?: T;
	error?: string;
	message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
		hasNext: boolean;
		hasPrev: boolean;
	};
}

export interface SearchParams {
	query?: string;
	genres?: string[];
	author?: string;
	yearFrom?: number;
	yearTo?: number;
	ratingMin?: number;
	ratingMax?: number;
	page?: number;
	limit?: number;
	sortBy?: "title" | "author" | "rating" | "year" | "popularity";
	sortOrder?: "asc" | "desc";
}
