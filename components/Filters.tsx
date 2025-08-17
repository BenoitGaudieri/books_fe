import { useState, useEffect } from "react";
import { Filter, X, Search } from "lucide-react";

export interface FilterState {
	selectedGenres: string[];
	selectedAuthors: string[];
	minRating: number;
	maxRating: number;
	yearRange: [number | null, number | null];
}

interface FiltersProps {
	genres: string[];
	authors: string[];
	onFilterChange: (filters: FilterState) => void;
	isOpen: boolean;
	onClose: () => void;
}

export function Filters({
	genres,
	authors,
	onFilterChange,
	isOpen,
	onClose,
}: FiltersProps) {
	const [filters, setFilters] = useState<FilterState>({
		selectedGenres: [],
		selectedAuthors: [],
		minRating: 0,
		maxRating: 5,
		yearRange: [null, null],
	});

	const [genreSearch, setGenreSearch] = useState("");
	const [authorSearch, setAuthorSearch] = useState("");

	const filteredGenres = genres.filter((genre) =>
		genre.toLowerCase().includes(genreSearch.toLowerCase())
	);

	const filteredAuthors = authors.filter((author) =>
		author.toLowerCase().includes(authorSearch.toLowerCase())
	);

	const handleGenreToggle = (genre: string) => {
		const newGenres = filters.selectedGenres.includes(genre)
			? filters.selectedGenres.filter((g) => g !== genre)
			: [...filters.selectedGenres, genre];

		const newFilters = { ...filters, selectedGenres: newGenres };
		setFilters(newFilters);
		onFilterChange(newFilters);
	};

	const handleAuthorToggle = (author: string) => {
		const newAuthors = filters.selectedAuthors.includes(author)
			? filters.selectedAuthors.filter((a) => a !== author)
			: [...filters.selectedAuthors, author];

		const newFilters = { ...filters, selectedAuthors: newAuthors };
		setFilters(newFilters);
		onFilterChange(newFilters);
	};

	const handleRatingChange = (min: number, max: number) => {
		const newFilters = { ...filters, minRating: min, maxRating: max };
		setFilters(newFilters);
		onFilterChange(newFilters);
	};

	const handleYearChange = (
		startYear: number | null,
		endYear: number | null
	) => {
		const newFilters = {
			...filters,
			yearRange: [startYear, endYear] as [number | null, number | null],
		};
		setFilters(newFilters);
		onFilterChange(newFilters);
	};

	const clearFilters = () => {
		const emptyFilters: FilterState = {
			selectedGenres: [],
			selectedAuthors: [],
			minRating: 0,
			maxRating: 5,
			yearRange: [null, null],
		};
		setFilters(emptyFilters);
		onFilterChange(emptyFilters);
	};

	const hasActiveFilters =
		filters.selectedGenres.length > 0 ||
		filters.selectedAuthors.length > 0 ||
		filters.minRating > 0 ||
		filters.maxRating < 5 ||
		filters.yearRange[0] !== null ||
		filters.yearRange[1] !== null;

	// Close on escape key
	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscape);
		}

		return () => {
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<>
			{/* Backdrop */}
			<div className="fixed inset-0 z-30" onClick={onClose} />

			{/* Sidebar */}
			<div className="fixed left-0 top-0 w-80 h-screen bg-white dark:bg-gray-800 shadow-xl z-40 overflow-hidden">
				{/* Header */}
				<div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
					<div className="flex items-center space-x-2">
						<Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
						<h2 className="text-lg font-semibold text-gray-900 dark:text-white">
							Filtri
						</h2>
						{hasActiveFilters && (
							<span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs">
								Attivi
							</span>
						)}
					</div>
					<button
						onClick={onClose}
						className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
					>
						<X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
					</button>
				</div>

				{/* Content */}
				<div className="flex-1 overflow-y-auto p-4 space-y-6 h-full">
					{/* Clear Filters Button */}
					{hasActiveFilters && (
						<button
							onClick={clearFilters}
							className="w-full py-2 px-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
						>
							Cancella Tutti i Filtri
						</button>
					)}

					{/* Rating Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
							Valutazione
						</label>
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
									Min
								</label>
								<input
									type="number"
									min="0"
									max="5"
									step="0.1"
									value={filters.minRating}
									onChange={(e) =>
										handleRatingChange(
											parseFloat(e.target.value),
											filters.maxRating
										)
									}
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								/>
							</div>
							<div>
								<label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
									Max
								</label>
								<input
									type="number"
									min="0"
									max="5"
									step="0.1"
									value={filters.maxRating}
									onChange={(e) =>
										handleRatingChange(
											filters.minRating,
											parseFloat(e.target.value)
										)
									}
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								/>
							</div>
						</div>
					</div>

					{/* Year Range Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
							Anno di Pubblicazione
						</label>
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
									Da
								</label>
								<input
									type="number"
									placeholder="1900"
									value={filters.yearRange[0] || ""}
									onChange={(e) =>
										handleYearChange(
											e.target.value
												? parseInt(e.target.value)
												: null,
											filters.yearRange[1]
										)
									}
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								/>
							</div>
							<div>
								<label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
									A
								</label>
								<input
									type="number"
									placeholder="2024"
									value={filters.yearRange[1] || ""}
									onChange={(e) =>
										handleYearChange(
											filters.yearRange[0],
											e.target.value
												? parseInt(e.target.value)
												: null
										)
									}
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								/>
							</div>
						</div>
					</div>

					{/* Genres Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
							Generi ({genres.length} totali)
						</label>

						{/* Genre Search */}
						<div className="relative mb-3">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
							<input
								type="text"
								placeholder="Cerca generi..."
								value={genreSearch}
								onChange={(e) => setGenreSearch(e.target.value)}
								className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							/>
						</div>

						{/* Selected Genres */}
						{filters.selectedGenres.length > 0 && (
							<div className="mb-3">
								<p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
									Selezionati:
								</p>
								<div className="flex flex-wrap gap-1">
									{filters.selectedGenres.map((genre) => (
										<span
											key={genre}
											className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
										>
											{genre}
											<button
												onClick={() =>
													handleGenreToggle(genre)
												}
												className="ml-1 hover:text-blue-600 dark:hover:text-blue-300"
											>
												<X className="w-3 h-3" />
											</button>
										</span>
									))}
								</div>
							</div>
						)}

						<div className="max-h-48 overflow-y-auto space-y-1 border border-gray-200 dark:border-gray-600 rounded-md p-2">
							{filteredGenres.map((genre) => (
								<label
									key={genre}
									className="flex items-center space-x-2 hover:bg-gray-50 dark:hover:bg-gray-700 p-1 rounded cursor-pointer"
								>
									<input
										type="checkbox"
										checked={filters.selectedGenres.includes(
											genre
										)}
										onChange={() =>
											handleGenreToggle(genre)
										}
										className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
									/>
									<span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
										{genre}
									</span>
								</label>
							))}
							{filteredGenres.length === 0 && (
								<p className="text-sm text-gray-500 dark:text-gray-400 text-center py-2">
									Nessun genere trovato
								</p>
							)}
						</div>
					</div>

					{/* Authors Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
							Autori ({authors.length} totali)
						</label>

						{/* Author Search */}
						<div className="relative mb-3">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
							<input
								type="text"
								placeholder="Cerca autori..."
								value={authorSearch}
								onChange={(e) =>
									setAuthorSearch(e.target.value)
								}
								className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							/>
						</div>

						{/* Selected Authors */}
						{filters.selectedAuthors.length > 0 && (
							<div className="mb-3">
								<p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
									Selezionati:
								</p>
								<div className="flex flex-wrap gap-1">
									{filters.selectedAuthors.map((author) => (
										<span
											key={author}
											className="inline-flex items-center px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full"
										>
											{author}
											<button
												onClick={() =>
													handleAuthorToggle(author)
												}
												className="ml-1 hover:text-green-600 dark:hover:text-green-300"
											>
												<X className="w-3 h-3" />
											</button>
										</span>
									))}
								</div>
							</div>
						)}

						<div className="max-h-48 overflow-y-auto space-y-1 border border-gray-200 dark:border-gray-600 rounded-md p-2">
							{filteredAuthors.map((author) => (
								<label
									key={author}
									className="flex items-center space-x-2 hover:bg-gray-50 dark:hover:bg-gray-700 p-1 rounded cursor-pointer"
								>
									<input
										type="checkbox"
										checked={filters.selectedAuthors.includes(
											author
										)}
										onChange={() =>
											handleAuthorToggle(author)
										}
										className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
									/>
									<span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
										{author}
									</span>
								</label>
							))}
							{filteredAuthors.length === 0 && (
								<p className="text-sm text-gray-500 dark:text-gray-400 text-center py-2">
									Nessun autore trovato
								</p>
							)}
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
