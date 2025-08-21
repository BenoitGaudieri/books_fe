// components/SavedSummaries.tsx
import { useState } from "react";
import { usePaginatedSummaries } from "@/hooks/usePaginatedSummaries";
import {
	BookOpen,
	Search,
	ChevronLeft,
	ChevronRight,
	Calendar,
	User,
	Trash2,
	ArrowUpDown,
	RefreshCw,
	Eye,
	AlertCircle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

export function SavedSummaries() {
	const {
		data,
		isLoading,
		error,
		filters,
		setFilters,
		setPage,
		refresh,
		deleteSummary,
	} = usePaginatedSummaries();

	const [searchInput, setSearchInput] = useState(filters.search || "");
	const [selectedSummary, setSelectedSummary] = useState<string | null>(null);
	const [deletingId, setDeletingId] = useState<string | null>(null);

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		setFilters({ ...filters, search: searchInput.trim() || undefined });
	};

	const handleSort = (sortBy: typeof filters.sortBy) => {
		const newSortOrder =
			filters.sortBy === sortBy && filters.sortOrder === "desc"
				? "asc"
				: "desc";
		setFilters({ ...filters, sortBy, sortOrder: newSortOrder });
	};

	const handleDelete = async (id: string, title: string) => {
		if (
			!confirm(
				`Sei sicuro di voler eliminare il riassunto di "${title}"?`
			)
		) {
			return;
		}

		setDeletingId(id);
		const success = await deleteSummary(id);

		if (!success) {
			alert("Errore durante l'eliminazione del riassunto");
		}

		setDeletingId(null);
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("it-IT", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const getSortIcon = (column: typeof filters.sortBy) => {
		if (filters.sortBy !== column) {
			return <ArrowUpDown className="w-4 h-4 opacity-50" />;
		}
		return (
			<ArrowUpDown
				className={`w-4 h-4 ${
					filters.sortOrder === "asc" ? "rotate-180" : ""
				}`}
			/>
		);
	};

	return (
		<div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
			{/* Header */}
			<div className="p-6 border-b border-gray-200 dark:border-gray-700">
				<div className="flex items-center justify-between mb-4">
					<div className="flex items-center space-x-2">
						<BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
						<h2 className="text-xl font-semibold text-gray-900 dark:text-white">
							Riassunti Salvati
						</h2>
					</div>

					<button
						onClick={refresh}
						disabled={isLoading}
						className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors disabled:opacity-50"
					>
						<RefreshCw
							className={`w-5 h-5 text-gray-500 dark:text-gray-400 ${
								isLoading ? "animate-spin" : ""
							}`}
						/>
					</button>
				</div>

				{/* Search Bar */}
				<form onSubmit={handleSearch} className="flex space-x-2">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
						<input
							type="text"
							placeholder="Cerca per titolo, autore o query..."
							value={searchInput}
							onChange={(e) => setSearchInput(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						/>
					</div>
					<button
						type="submit"
						className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
					>
						Cerca
					</button>
				</form>

				{/* Stats */}
				{data && (
					<div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
						Mostrando {data.summaries.length} di {data.total}{" "}
						riassunti
						{filters.search && ` per "${filters.search}"`}
					</div>
				)}
			</div>

			{/* Content */}
			<div className="p-6">
				{error && (
					<div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
						<div className="flex items-center space-x-2">
							<AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
							<p className="text-red-700 dark:text-red-400">
								{error}
							</p>
						</div>
					</div>
				)}

				{isLoading && (
					<div className="text-center py-8">
						<RefreshCw className="w-8 h-8 animate-spin mx-auto text-gray-400 mb-2" />
						<p className="text-gray-600 dark:text-gray-400">
							Caricamento riassunti...
						</p>
					</div>
				)}

				{data && data.summaries.length === 0 && !isLoading && (
					<div className="text-center py-8">
						<BookOpen className="w-12 h-12 mx-auto text-gray-400 mb-4" />
						<p className="text-gray-600 dark:text-gray-400">
							{filters.search
								? "Nessun riassunto trovato per la ricerca corrente"
								: "Nessun riassunto salvato"}
						</p>
					</div>
				)}

				{data && data.summaries.length > 0 && (
					<>
						{/* Table */}
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead>
									<tr className="border-b border-gray-200 dark:border-gray-700">
										<th className="text-left py-3 px-2">
											<button
												onClick={() =>
													handleSort("title")
												}
												className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
											>
												<span>Titolo</span>
												{getSortIcon("title")}
											</button>
										</th>
										<th className="text-left py-3 px-2">
											<button
												onClick={() =>
													handleSort("author")
												}
												className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
											>
												<span>Autore</span>
												{getSortIcon("author")}
											</button>
										</th>
										<th className="text-left py-3 px-2">
											<button
												onClick={() =>
													handleSort("created_at")
												}
												className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
											>
												<span>Creato</span>
												{getSortIcon("created_at")}
											</button>
										</th>
										<th className="text-left py-3 px-2">
											Azioni
										</th>
									</tr>
								</thead>
								<tbody>
									{data.summaries.map((summary) => (
										<tr
											key={summary.id}
											className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
										>
											<td className="py-4 px-2">
												<div className="font-medium text-gray-900 dark:text-white line-clamp-2">
													{summary.title}
												</div>
											</td>
											<td className="py-4 px-2">
												<div className="text-gray-600 dark:text-gray-400">
													{summary.author}
												</div>
											</td>
											<td className="py-4 px-2">
												<div className="text-sm text-gray-500 dark:text-gray-400">
													{formatDate(
														summary.created_at
													)}
												</div>
											</td>
											<td className="py-4 px-2">
												<div className="flex items-center space-x-2">
													<button
														onClick={() =>
															setSelectedSummary(
																selectedSummary ===
																	summary.id
																	? null
																	: summary.id
															)
														}
														className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full transition-colors"
														title="Visualizza riassunto"
													>
														<Eye className="w-4 h-4 text-gray-500 dark:text-gray-400" />
													</button>
													<button
														onClick={() =>
															handleDelete(
																summary.id,
																summary.title
															)
														}
														disabled={
															deletingId ===
															summary.id
														}
														className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full transition-colors disabled:opacity-50"
														title="Elimina riassunto"
													>
														<Trash2 className="w-4 h-4 text-red-500 dark:text-red-400" />
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						{/* Summary Detail */}
						{selectedSummary && (
							<div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
								{(() => {
									const summary = data.summaries.find(
										(s) => s.id === selectedSummary
									);
									if (!summary) return null;

									return (
										<div>
											<div className="flex items-center justify-between mb-3">
												<h3 className="font-semibold text-gray-900 dark:text-white">
													Riassunto: {summary.title}
												</h3>
												<button
													onClick={() =>
														setSelectedSummary(null)
													}
													className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
												>
													✕
												</button>
											</div>
											<div className="prose dark:prose-invert max-w-none text-sm">
												<ReactMarkdown>
													{summary.summary}
												</ReactMarkdown>
											</div>
											<div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600 text-xs text-gray-500 dark:text-gray-400">
												Query: {summary.search_query}
											</div>
										</div>
									);
								})()}
							</div>
						)}

						{/* Pagination */}
						{data.totalPages > 1 && (
							<div className="mt-6 flex items-center justify-between">
								<div className="text-sm text-gray-600 dark:text-gray-400">
									Pagina {data.page} di {data.totalPages}
								</div>

								<div className="flex items-center space-x-2">
									<button
										onClick={() => setPage(data.page - 1)}
										disabled={!data.hasPrev}
										className="flex items-center px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										<ChevronLeft className="w-4 h-4 mr-1" />
										Precedente
									</button>

									<button
										onClick={() => setPage(data.page + 1)}
										disabled={!data.hasNext}
										className="flex items-center px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										Successiva
										<ChevronRight className="w-4 h-4 ml-1" />
									</button>
								</div>
							</div>
						)}
					</>
				)}
			</div>
		</div>
	);
}
