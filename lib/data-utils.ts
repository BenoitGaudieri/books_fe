import { Book, BookData, GenreStats, AuthorStats } from "@/models/Book";

export function calculateGenreStats(books: Book[]): GenreStats[] {
	const genreMap = new Map<string, { books: Book[]; totalRating: number }>();

	books.forEach((book) => {
		if (book.primary_genre) {
			if (!genreMap.has(book.primary_genre)) {
				genreMap.set(book.primary_genre, { books: [], totalRating: 0 });
			}
			const genreData = genreMap.get(book.primary_genre)!;
			genreData.books.push(book);
			genreData.totalRating += book.rating;
		}
	});

	return Array.from(genreMap.entries())
		.map(([genre, data]) => ({
			genre,
			count: data.books.length,
			avgRating:
				Math.round((data.totalRating / data.books.length) * 100) / 100,
			books: data.books,
		}))
		.sort((a, b) => b.count - a.count);
}

export function calculateAuthorStats(books: Book[]): AuthorStats[] {
	const authorMap = new Map<string, { books: Book[]; totalRating: number }>();

	books.forEach((book) => {
		if (!authorMap.has(book.author)) {
			authorMap.set(book.author, { books: [], totalRating: 0 });
		}
		const authorData = authorMap.get(book.author)!;
		authorData.books.push(book);
		authorData.totalRating += book.rating;
	});

	return Array.from(authorMap.entries())
		.map(([author, data]) => ({
			author,
			bookCount: data.books.length,
			avgRating:
				Math.round((data.totalRating / data.books.length) * 100) / 100,
			books: data.books,
		}))
		.sort((a, b) => b.bookCount - a.bookCount);
}

export function getTopRatedBooks(books: Book[], limit: number = 10): Book[] {
	return [...books].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export function getBooksByYear(books: Book[]): { [year: number]: number } {
	const yearMap: { [year: number]: number } = {};

	books.forEach((book) => {
		if (book.year) {
			yearMap[book.year] = (yearMap[book.year] || 0) + 1;
		}
	});

	return yearMap;
}

export function getRatingDistribution(books: Book[]): {
	[rating: string]: number;
} {
	const ratingRanges: { [rating: string]: number } = {
		"0-1": 0,
		"1-2": 0,
		"2-3": 0,
		"3-4": 0,
		"4-5": 0,
	};

	books.forEach((book) => {
		const rating = book.rating;
		if (rating >= 0 && rating < 1) ratingRanges["0-1"]++;
		else if (rating >= 1 && rating < 2) ratingRanges["1-2"]++;
		else if (rating >= 2 && rating < 3) ratingRanges["2-3"]++;
		else if (rating >= 3 && rating < 4) ratingRanges["3-4"]++;
		else if (rating >= 4 && rating <= 5) ratingRanges["4-5"]++;
	});

	return ratingRanges;
}

export function searchBooks(books: Book[], query: string): Book[] {
	const lowercaseQuery = query.toLowerCase();
	return books.filter(
		(book) =>
			book.title.toLowerCase().includes(lowercaseQuery) ||
			book.author.toLowerCase().includes(lowercaseQuery) ||
			book.description.toLowerCase().includes(lowercaseQuery) ||
			book.genres.some((genre) =>
				genre.toLowerCase().includes(lowercaseQuery)
			)
	);
}
