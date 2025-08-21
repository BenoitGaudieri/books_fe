// hooks/usePaginatedSummaries.ts
import { useState, useEffect, useCallback } from "react";
import { BookSummaryRecord } from "@/lib/supabase";

interface PaginatedSummaries {
	summaries: BookSummaryRecord[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
	hasNext: boolean;
	hasPrev: boolean;
}

interface SummaryFilters {
	search?: string;
	sortBy?: "created_at" | "updated_at" | "title" | "author";
	sortOrder?: "asc" | "desc";
}

interface UsePaginatedSummariesReturn {
	data: PaginatedSummaries | null;
	isLoading: boolean;
	error: string | null;
	filters: SummaryFilters;
	setFilters: (filters: SummaryFilters) => void;
	setPage: (page: number) => void;
	refresh: () => void;
	deleteSummary: (id: string) => Promise<boolean>;
}

export function usePaginatedSummaries(
	initialPage: number = 1,
	initialLimit: number = 20
): UsePaginatedSummariesReturn {
	const [data, setData] = useState<PaginatedSummaries | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [page, setPage] = useState(initialPage);
	const [filters, setFilters] = useState<SummaryFilters>({
		sortBy: "created_at",
		sortOrder: "desc",
	});

	const fetchSummaries = useCallback(async () => {
		setIsLoading(true);
		setError(null);

		try {
			const params = new URLSearchParams({
				page: page.toString(),
				limit: initialLimit.toString(),
				...(filters.search && { search: filters.search }),
				...(filters.sortBy && { sortBy: filters.sortBy }),
				...(filters.sortOrder && { sortOrder: filters.sortOrder }),
			});

			const response = await fetch(
				`/api/book-summary/summaries?${params}`
			);

			if (!response.ok) {
				throw new Error(
					`HTTP ${response.status}: ${response.statusText}`
				);
			}

			const result = await response.json();
			setData(result);
		} catch (err) {
			console.error("Error fetching summaries:", err);
			setError(err instanceof Error ? err.message : "Unknown error");
		} finally {
			setIsLoading(false);
		}
	}, [page, initialLimit, filters]);

	const deleteSummary = useCallback(
		async (id: string): Promise<boolean> => {
			try {
				const response = await fetch(
					`/api/book-summary/summaries?id=${id}`,
					{
						method: "DELETE",
					}
				);

				if (!response.ok) {
					throw new Error(
						`Failed to delete summary: ${response.statusText}`
					);
				}

				// Refresh data after successful deletion
				await fetchSummaries();
				return true;
			} catch (err) {
				console.error("Error deleting summary:", err);
				setError(
					err instanceof Error
						? err.message
						: "Failed to delete summary"
				);
				return false;
			}
		},
		[fetchSummaries]
	);

	const handleSetFilters = useCallback((newFilters: SummaryFilters) => {
		setFilters(newFilters);
		setPage(1); // Reset to first page when filters change
	}, []);

	const handleSetPage = useCallback((newPage: number) => {
		setPage(newPage);
	}, []);

	const refresh = useCallback(() => {
		fetchSummaries();
	}, [fetchSummaries]);

	// Fetch data when dependencies change
	useEffect(() => {
		fetchSummaries();
	}, [fetchSummaries]);

	return {
		data,
		isLoading,
		error,
		filters,
		setFilters: handleSetFilters,
		setPage: handleSetPage,
		refresh,
		deleteSummary,
	};
}
