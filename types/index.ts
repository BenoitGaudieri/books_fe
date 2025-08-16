import { SearchParams } from "./api";
import { Book } from "./book";
import { Genre } from "./genre";
import { BookSummary, SummaryGenerationRequest } from "./summary";

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Constants types
export type Theme = "light" | "dark" | "system";
export type Language = "it" | "en" | "es" | "fr" | "de";

// Hook return types
export interface UseBookSearchReturn {
	books: Book[];
	loading: boolean;
	error: string | null;
	totalCount: number;
	hasMore: boolean;
	searchBooks: (params: SearchParams) => Promise<void>;
	loadMore: () => Promise<void>;
	reset: () => void;
}

export interface UseGenresReturn {
	genres: Genre[];
	loading: boolean;
	error: string | null;
	getGenreBySlug: (slug: string) => Genre | undefined;
	refreshGenres: () => Promise<void>;
}

export interface UseSummariesReturn {
	summaries: BookSummary[];
	loading: boolean;
	error: string | null;
	generateSummary: (
		request: SummaryGenerationRequest
	) => Promise<BookSummary>;
	getSummaryByBookId: (bookId: number) => BookSummary | undefined;
	deleteSummary: (summaryId: string) => Promise<void>;
	refreshSummaries: () => Promise<void>;
}
