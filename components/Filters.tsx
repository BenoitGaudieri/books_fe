import { useState } from "react";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";

interface FiltersProps {
	genres: string[];
	authors: string[];
	onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
	selectedGenres: string[];
	selectedAuthors: string[];
	minRating: number;
	maxRating: number;
	yearRange: [number | null, number | null];
}

export function Filters({ genres, authors, onFilterChange }: FiltersProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [filters, setFilters] = useState<FilterState>({
		selectedGenres: [],
		selectedAuthors: [],
		minRating: 0,
		maxRating: 5,
		yearRange: [null, null],
	});

	const topGenres = genres.slice(0, 20);
	const topAuthors = authors.slice(0, 20);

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

	return (
		<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="w-full flex items-center justify-between p-4 text-left"
			>
				<div className="flex items-center space-x-2">
					<Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
					<span className="font-medium text-gray-900 dark:text-white">
						Filtri
					</span>
					{hasActiveFilters && (
						<span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs">
							Attivi
						</span>
					)}
				</div>
				{isOpen ? (
					<ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
				) : (
					<ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
				)}
			</button>

			{isOpen && (
				<div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-6">
					{/* Rating Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
								/>
							</div>
						</div>
					</div>

					{/* Year Range Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
									className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
								/>
							</div>
						</div>
					</div>

					{/* Genres Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Generi (Top 20)
						</label>
						<div className="max-h-40 overflow-y-auto space-y-2">
							{topGenres.map((genre) => (
								<label
									key={genre}
									className="flex items-center space-x-2"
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
									<span className="text-sm text-gray-700 dark:text-gray-300">
										{genre}
									</span>
								</label>
							))}
						</div>
					</div>

					{/* Authors Filter */}
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Autori (Top 20)
						</label>
						<div className="max-h-40 overflow-y-auto space-y-2">
							{topAuthors.map((author) => (
								<label
									key={author}
									className="flex items-center space-x-2"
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
									<span className="text-sm text-gray-700 dark:text-gray-300">
										{author}
									</span>
								</label>
							))}
						</div>
					</div>

					{/* Clear Filters Button */}
					{hasActiveFilters && (
						<button
							onClick={clearFilters}
							className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
						>
							Cancella Filtri
						</button>
					)}
				</div>
			)}
		</div>
	);
}
