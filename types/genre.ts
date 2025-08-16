import { Book } from "./book";

export interface Genre {
	name: string;
	slug: string;
	bookCount: number;
	totalBooks: number;
	books: Book[];
	averageRating?: number;
	mostPopularBook?: Book;
}

export interface GenreStats {
	name: string;
	count: number;
	percentage: number;
	averageRating: number;
	color: string;
}
