import { Book } from "./book";
import { GenreStats } from "./genre";

export interface DashboardStats {
	totalBooks: number;
	totalGenres: number;
	totalAuthors: number;
	averageRating: number;
	booksPerYear: Record<string, number>;
	topGenres: GenreStats[];
	topAuthors: Array<{
		name: string;
		bookCount: number;
		averageRating: number;
	}>;
	ratingDistribution: Record<string, number>;
	recentlyAdded: Book[];
}
