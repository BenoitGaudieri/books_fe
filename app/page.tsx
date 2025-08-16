"use client";

import { useState } from "react";
import { Book } from "@/models/Book";
import { useBooksData, useFilteredBooks } from "@/hooks/useBooksData";
import { BookCard } from "@/components/BookCard";
import { BookModal } from "@/components/BookModal";
import { SearchBar } from "@/components/SearchBar";
import { Filters, FilterState } from "@/components/Filters";
import { StatsCharts } from "@/components/StatsCharts";
import { BarChart, BookOpen, Search, TrendingUp } from "lucide-react";

export default function Home() {
	const {
		allBooks,
		loading,
		error,
		genreStats,
		authorStats,
		topRatedBooks,
		yearData,
		ratingDistribution,
		allGenres,
		allAuthors,
	} = useBooksData();

	const [activeTab, setActiveTab] = useState<"explore" | "stats">("explore");
	const [searchQuery, setSearchQuery] = useState("");
	const [filters, setFilters] = useState<FilterState>({
		selectedGenres: [],
		selectedAuthors: [],
		minRating: 0,
		maxRating: 5,
		yearRange: [null, null],
	});
	const [selectedBook, setSelectedBook] = useState<Book | null>(null);
	const [currentPage, setCurrentPage] = useState(1);
	const booksPerPage = 12;

	const filteredBooks = useFilteredBooks(allBooks, searchQuery, filters);

	const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
	const startIndex = (currentPage - 1) * booksPerPage;
	const currentBooks = filteredBooks.slice(
		startIndex,
		startIndex + booksPerPage
	);

	const handleSearch = (query: string) => {
		setSearchQuery(query);
		setCurrentPage(1);
	};

	const handleFilterChange = (newFilters: FilterState) => {
		setFilters(newFilters);
		setCurrentPage(1);
	};

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
					<p className="text-gray-600 dark:text-gray-400">
						Caricamento libri...
					</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
				<div className="text-center">
					<p className="text-red-600 dark:text-red-400 mb-4">
						Errore nel caricamento: {error}
					</p>
					<button
						onClick={() => window.location.reload()}
						className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
					>
						Riprova
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
			<div className="container mx-auto px-4 py-8">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
						Libreria Digitale
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Esplora la collezione di{" "}
						{allBooks.length.toLocaleString()} libri
					</p>
				</div>

				{/* Tabs */}
				<div className="flex space-x-1 mb-8 bg-gray-200 dark:bg-gray-800 p-1 rounded-lg w-fit">
					<button
						onClick={() => setActiveTab("explore")}
						className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
							activeTab === "explore"
								? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
								: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
						}`}
					>
						<Search className="w-4 h-4" />
						<span>Esplora</span>
					</button>
					<button
						onClick={() => setActiveTab("stats")}
						className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
							activeTab === "stats"
								? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
								: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
						}`}
					>
						<BarChart className="w-4 h-4" />
						<span>Statistiche</span>
					</button>
				</div>

				{activeTab === "explore" && (
					<div className="space-y-6">
						{/* Search and Filters */}
						<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
							<div className="lg:col-span-3">
								<SearchBar onSearch={handleSearch} />
							</div>
							<div>
								<Filters
									genres={allGenres.filter(
										(genre): genre is string =>
											genre !== undefined
									)}
									authors={allAuthors}
									onFilterChange={handleFilterChange}
								/>
							</div>
						</div>

						{/* Results Info */}
						<div className="flex items-center justify-between">
							<p className="text-gray-600 dark:text-gray-400">
								{searchQuery ||
								filters.selectedGenres.length > 0 ||
								filters.selectedAuthors.length > 0 ? (
									<>
										Trovati{" "}
										{filteredBooks.length.toLocaleString()}{" "}
										libri
									</>
								) : (
									<>
										Mostrando tutti i{" "}
										{allBooks.length.toLocaleString()} libri
									</>
								)}
							</p>

							{totalPages > 1 && (
								<div className="flex items-center space-x-2">
									<span className="text-sm text-gray-600 dark:text-gray-400">
										Pagina {currentPage} di {totalPages}
									</span>
								</div>
							)}
						</div>

						{/* Books Grid */}
						{currentBooks.length > 0 ? (
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
								{currentBooks.map((book, index) => (
									<BookCard
										key={`${book.title}-${book.author}-${index}`}
										book={book}
										onClick={() => setSelectedBook(book)}
									/>
								))}
							</div>
						) : (
							<div className="text-center py-12">
								<BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
								<p className="text-gray-600 dark:text-gray-400 text-lg">
									Nessun libro trovato per i criteri di
									ricerca
								</p>
							</div>
						)}

						{/* Pagination */}
						{totalPages > 1 && (
							<div className="flex justify-center items-center space-x-2 mt-8">
								<button
									onClick={() =>
										setCurrentPage(
											Math.max(1, currentPage - 1)
										)
									}
									disabled={currentPage === 1}
									className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
								>
									Precedente
								</button>

								<div className="flex space-x-1">
									{Array.from(
										{ length: Math.min(5, totalPages) },
										(_, i) => {
											const pageNumber =
												Math.max(
													1,
													Math.min(
														totalPages - 4,
														currentPage - 2
													)
												) + i;
											return (
												<button
													key={pageNumber}
													onClick={() =>
														setCurrentPage(
															pageNumber
														)
													}
													className={`px-3 py-2 rounded-md ${
														currentPage ===
														pageNumber
															? "bg-blue-600 text-white"
															: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
													}`}
												>
													{pageNumber}
												</button>
											);
										}
									)}
								</div>

								<button
									onClick={() =>
										setCurrentPage(
											Math.min(
												totalPages,
												currentPage + 1
											)
										)
									}
									disabled={currentPage === totalPages}
									className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
								>
									Successiva
								</button>
							</div>
						)}
					</div>
				)}

				{activeTab === "stats" && (
					<div className="space-y-8">
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
							<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
								<div className="flex items-center space-x-3">
									<BookOpen className="w-8 h-8 text-blue-600" />
									<div>
										<p className="text-2xl font-bold text-gray-900 dark:text-white">
											{allBooks.length.toLocaleString()}
										</p>
										<p className="text-gray-600 dark:text-gray-400">
											Libri Totali
										</p>
									</div>
								</div>
							</div>

							<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
								<div className="flex items-center space-x-3">
									<TrendingUp className="w-8 h-8 text-green-600" />
									<div>
										<p className="text-2xl font-bold text-gray-900 dark:text-white">
											{genreStats.length}
										</p>
										<p className="text-gray-600 dark:text-gray-400">
											Generi Unici
										</p>
									</div>
								</div>
							</div>

							<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
								<div className="flex items-center space-x-3">
									<BarChart className="w-8 h-8 text-purple-600" />
									<div>
										<p className="text-2xl font-bold text-gray-900 dark:text-white">
											{authorStats.length.toLocaleString()}
										</p>
										<p className="text-gray-600 dark:text-gray-400">
											Autori Unici
										</p>
									</div>
								</div>
							</div>
						</div>

						<StatsCharts
							genreStats={genreStats}
							ratingDistribution={ratingDistribution}
							yearData={yearData}
						/>

						{/* Top Rated Books */}
						<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
							<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
								Top 20 Libri Più Votati
							</h3>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
								{topRatedBooks.map((book, index) => (
									<BookCard
										key={`top-${book.title}-${book.author}-${index}`}
										book={book}
										onClick={() => setSelectedBook(book)}
									/>
								))}
							</div>
						</div>
					</div>
				)}

				{/* Book Modal */}
				<BookModal
					book={selectedBook}
					isOpen={!!selectedBook}
					onClose={() => setSelectedBook(null)}
				/>
			</div>
		</div>
	);
}
