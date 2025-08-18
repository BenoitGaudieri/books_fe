"use client";

import { useState } from "react";
import { Book } from "@/models/Book";
import { useBooksData, useFilteredBooks } from "@/hooks/useBooksData";
import { BookListItem } from "@/components/BookListItem";
import { BookModal } from "@/components/BookModal";
import { SearchBar } from "@/components/SearchBar";
import { Filters, FilterState } from "@/components/Filters";
import { StatsCharts } from "@/components/StatsCharts";
import { BarChart, BookOpen, Search, TrendingUp, Filter } from "lucide-react";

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
	const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
	const booksPerPage = 20;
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
			{/* Desktop Fixed Filters Panel */}
			<div className="hidden lg:block w-80 h-screen fixed left-0 top-0 bg-white dark:bg-gray-800 shadow-xl overflow-hidden border-r border-gray-200 dark:border-gray-700 z-30">
				<Filters
					genres={allGenres.filter((genre): genre is string =>
						Boolean(genre)
					)}
					authors={allAuthors}
					onFilterChange={handleFilterChange}
				/>
			</div>

			{/* Mobile Filters Overlay */}
			{isMobileFiltersOpen && (
				<>
					<div
						className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
						onClick={() => setIsMobileFiltersOpen(false)}
					/>
					<div className="lg:hidden fixed left-0 top-0 w-80 h-screen bg-white dark:bg-gray-800 shadow-xl overflow-hidden z-50">
						<div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
							<h2 className="text-lg font-semibold text-gray-900 dark:text-white">
								Filtri
							</h2>
							<button
								onClick={() => setIsMobileFiltersOpen(false)}
								className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
							>
								<svg
									className="w-5 h-5"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>
						</div>
						<div className="h-full">
							<Filters
								genres={allGenres.filter(
									(genre): genre is string => Boolean(genre)
								)}
								authors={allAuthors}
								onFilterChange={handleFilterChange}
							/>
						</div>
					</div>
				</>
			)}

			{/* Main Content */}
			<div className="lg:ml-80">
				<div className="container mx-auto px-4 lg:px-6 py-4 lg:py-8">
					{/* Header */}
					<div className="mb-6 lg:mb-8">
						<div className="flex items-center justify-between mb-2">
							<h1 className="text-2xl lg:text-4xl font-bold text-gray-900 dark:text-white">
								Libreria Digitale
							</h1>
							{/* Mobile Filter Button */}
							<button
								onClick={() => setIsMobileFiltersOpen(true)}
								className="lg:hidden p-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
							>
								<Filter className="w-5 h-5 text-gray-700 dark:text-gray-300" />
							</button>
						</div>
						<p className="text-gray-600 dark:text-gray-400 text-sm lg:text-base">
							Esplora la collezione di{" "}
							{allBooks.length.toLocaleString()} libri
						</p>
					</div>

					{/* Tabs */}
					<div className="flex space-x-1 mb-6 lg:mb-8 bg-gray-200 dark:bg-gray-800 p-1 rounded-lg w-full lg:w-fit overflow-hidden">
						<button
							onClick={() => setActiveTab("explore")}
							className={`flex items-center justify-center space-x-2 px-3 lg:px-4 py-2 rounded-md transition-colors flex-1 lg:flex-none ${
								activeTab === "explore"
									? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
									: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
							}`}
						>
							<Search className="w-4 h-4" />
							<span className="text-sm lg:text-base">
								Esplora
							</span>
						</button>
						<button
							onClick={() => setActiveTab("stats")}
							className={`flex items-center justify-center space-x-2 px-3 lg:px-4 py-2 rounded-md transition-colors flex-1 lg:flex-none ${
								activeTab === "stats"
									? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
									: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
							}`}
						>
							<BarChart className="w-4 h-4" />
							<span className="text-sm lg:text-base">
								Statistiche
							</span>
						</button>
					</div>

					{activeTab === "explore" && (
						<div className="space-y-6">
							{/* Search Bar */}
							<div className="mb-6">
								<SearchBar onSearch={handleSearch} />
							</div>

							{/* Active Filters Preview */}
							{(filters.selectedGenres.length > 0 ||
								filters.selectedAuthors.length > 0) && (
								<div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
									<div className="flex items-center justify-between mb-2">
										<h3 className="font-medium text-gray-900 dark:text-white">
											Filtri Attivi
										</h3>
										<button
											onClick={() =>
												setFilters({
													selectedGenres: [],
													selectedAuthors: [],
													minRating: 0,
													maxRating: 5,
													yearRange: [null, null],
												})
											}
											className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
										>
											Cancella tutto
										</button>
									</div>
									<div className="flex flex-wrap gap-2">
										{filters.selectedGenres.map(
											(genre: string) => (
												<span
													key={genre}
													className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
												>
													Genere: {genre}
												</span>
											)
										)}
										{filters.selectedAuthors.map(
											(author: string) => (
												<span
													key={author}
													className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded-full"
												>
													Autore: {author}
												</span>
											)
										)}
									</div>
								</div>
							)}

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
											{allBooks.length.toLocaleString()}{" "}
											libri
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

							{/* Books List */}
							{currentBooks.length > 0 ? (
								<div className="space-y-4">
									{currentBooks.map((book, index) => (
										<BookListItem
											key={`${book.title}-${book.author}-${index}`}
											book={book}
											onClick={() =>
												setSelectedBook(book)
											}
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
								<div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-2 mt-6 lg:mt-8">
									<button
										onClick={() =>
											setCurrentPage(
												Math.max(1, currentPage - 1)
											)
										}
										disabled={currentPage === 1}
										className="w-full sm:w-auto px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 text-sm lg:text-base"
									>
										Precedente
									</button>

									<div className="flex space-x-1 overflow-x-auto max-w-full">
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
														className={`px-2 lg:px-3 py-2 rounded-md text-sm lg:text-base ${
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
										className="w-full sm:w-auto px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 text-sm lg:text-base"
									>
										Successiva
									</button>
								</div>
							)}
						</div>
					)}

					{activeTab === "stats" && (
						<div className="space-y-6 lg:space-y-8">
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
								<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6">
									<div className="flex items-center space-x-3">
										<BookOpen className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600" />
										<div>
											<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
												{allBooks.length.toLocaleString()}
											</p>
											<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
												Libri Totali
											</p>
										</div>
									</div>
								</div>

								<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6">
									<div className="flex items-center space-x-3">
										<TrendingUp className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
										<div>
											<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
												{genreStats.length}
											</p>
											<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
												Generi Unici
											</p>
										</div>
									</div>
								</div>

								<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6 sm:col-span-2 lg:col-span-1">
									<div className="flex items-center space-x-3">
										<BarChart className="w-6 h-6 lg:w-8 lg:h-8 text-purple-600" />
										<div>
											<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
												{authorStats.length.toLocaleString()}
											</p>
											<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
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
							<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6">
								<h3 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white mb-4">
									Top 20 Libri Più Votati
								</h3>
								<div className="space-y-2 lg:space-y-3">
									{topRatedBooks.map((book, index) => (
										<BookListItem
											key={`top-${book.title}-${book.author}-${index}`}
											book={book}
											onClick={() =>
												setSelectedBook(book)
											}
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
		</div>
	);
}
