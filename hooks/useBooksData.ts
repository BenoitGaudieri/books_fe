import { useState, useEffect, useMemo } from "react";
import { Book, BookData, GenreStats, AuthorStats } from "@/models/Book";
import {
	calculateGenreStats,
	calculateAuthorStats,
	getTopRatedBooks,
	getBooksByYear,
	getRatingDistribution,
	searchBooks,
} from "@/lib/data-utils";
import { FilterState } from "@/components/Filters";

export function useBooksData() {
	const [allBooks, setAllBooks] = useState<Book[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		async function loadBooks() {
			try {
				setLoading(true);
				const response = await fetch("/data/all_books_flat.json");
				if (!response.ok) {
					throw new Error("Failed to load books data");
				}
				const data: BookData = await response.json();
				setAllBooks(data.books);
			} catch (err) {
				setError(err instanceof Error ? err.message : "Unknown error");
			} finally {
				setLoading(false);
			}
		}

		loadBooks();
	}, []);

	const memoizedStats = useMemo(() => {
		if (allBooks.length === 0) {
			return {
				genreStats: [],
				authorStats: [],
				topRatedBooks: [],
				yearData: {},
				ratingDistribution: {},
				allGenres: [],
				allAuthors: [],
			};
		}

		const genreStats = calculateGenreStats(allBooks);
		const authorStats = calculateAuthorStats(allBooks);
		const topRatedBooks = getTopRatedBooks(allBooks, 20);
		const yearData = getBooksByYear(allBooks);
		const ratingDistribution = getRatingDistribution(allBooks);

		const allGenres = Array.from(
			new Set(allBooks.map((book) => book.primary_genre).filter(Boolean))
		).sort();
		const allAuthors = Array.from(
			new Set(allBooks.map((book) => book.author))
		).sort();

		return {
			genreStats,
			authorStats,
			topRatedBooks,
			yearData,
			ratingDistribution,
			allGenres,
			allAuthors,
		};
	}, [allBooks]);

	return {
		allBooks,
		loading,
		error,
		...memoizedStats,
	};
}

export function useFilteredBooks(
	books: Book[],
	searchQuery: string,
	filters: FilterState
) {
	return useMemo(() => {
		let filteredBooks = books;

		// Apply search
		if (searchQuery.trim()) {
			filteredBooks = searchBooks(filteredBooks, searchQuery);
		}

		// Apply filters
		if (filters.selectedGenres.length > 0) {
			filteredBooks = filteredBooks.filter(
				(book) =>
					book.primary_genre &&
					filters.selectedGenres.includes(book.primary_genre)
			);
		}

		if (filters.selectedAuthors.length > 0) {
			filteredBooks = filteredBooks.filter((book) =>
				filters.selectedAuthors.includes(book.author)
			);
		}

		if (filters.minRating > 0 || filters.maxRating < 5) {
			filteredBooks = filteredBooks.filter(
				(book) =>
					book.rating >= filters.minRating &&
					book.rating <= filters.maxRating
			);
		}

		if (filters.yearRange[0] !== null || filters.yearRange[1] !== null) {
			filteredBooks = filteredBooks.filter((book) => {
				if (!book.year) return false;
				const startYear = filters.yearRange[0];
				const endYear = filters.yearRange[1];

				if (startYear !== null && book.year < startYear) return false;
				if (endYear !== null && book.year > endYear) return false;

				return true;
			});
		}

		return filteredBooks;
	}, [books, searchQuery, filters]);
}
