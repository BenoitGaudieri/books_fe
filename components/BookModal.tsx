import { useState, useEffect } from "react";
import { Book } from "@/models/Book";
import {
	X,
	Star,
	Calendar,
	Tag,
	BookOpen,
	Sparkles,
	Loader2,
	Database,
	Zap,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

interface BookModalProps {
	book: Book | null;
	isOpen: boolean;
	onClose: () => void;
}

interface SummaryResponse {
	summary: string;
	cached?: boolean;
	message?: string;
}

export function BookModal({ book, isOpen, onClose }: BookModalProps) {
	const [summary, setSummary] = useState<string>("");
	const [isLoadingSummary, setIsLoadingSummary] = useState(false);
	const [summaryError, setSummaryError] = useState<string>("");
	const [isCached, setIsCached] = useState<boolean>(false);

	// Reset dello stato quando cambia il libro o si chiude la modale
	useEffect(() => {
		if (!isOpen || !book) {
			setSummary("");
			setIsLoadingSummary(false);
			setSummaryError("");
			setIsCached(false);
		}
	}, [book?.title, book?.author, isOpen]);

	if (!isOpen || !book) return null;

	const generateSummary = async () => {
		if (!book.search_query) {
			setSummaryError("Query di ricerca non disponibile");
			return;
		}

		setIsLoadingSummary(true);
		setSummaryError("");
		setSummary("");
		setIsCached(false);

		try {
			const response = await fetch("/api/book-summary", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					searchQuery: book.search_query,
					bookTitle: book.title,
					author: book.author,
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(
					data.error || "Errore nella generazione del riassunto"
				);
			}

			setSummary(data.summary);
			setIsCached(data.cached || false);
		} catch (error) {
			console.error("Error generating summary:", error);
			setSummaryError(
				error instanceof Error
					? error.message
					: "Errore nella generazione del riassunto"
			);
		} finally {
			setIsLoadingSummary(false);
		}
	};

	const resetSummary = () => {
		setSummary("");
		setSummaryError("");
		setIsCached(false);
	};

	return (
		<div className="fixed inset-0 bg-[#0000005b] flex items-center justify-center p-4 z-50">
			<div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
				<div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
					<h2 className="text-xl font-bold text-gray-900 dark:text-white flex-1 pr-4">
						{book.title}
					</h2>
					<button
						onClick={onClose}
						className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
					>
						<X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
					</button>
				</div>

				<div className="p-6 space-y-4">
					<div className="flex items-center space-x-4">
						<div className="flex items-center space-x-1">
							<Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
							<span className="font-bold text-lg text-gray-900 dark:text-white">
								{book.rating}
							</span>
						</div>
						{book.year && (
							<div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
								<Calendar className="w-5 h-5" />
								<span>{book.year}</span>
							</div>
						)}
					</div>

					<div>
						<p className="text-gray-600 dark:text-gray-400 font-medium mb-1">
							Autore
						</p>
						<p className="text-lg text-gray-900 dark:text-white">
							{book.author}
						</p>
					</div>

					{book.series && (
						<div>
							<p className="text-gray-600 dark:text-gray-400 font-medium mb-1">
								Serie
							</p>
							<p className="text-blue-600 dark:text-blue-400 font-medium">
								{book.series}
							</p>
						</div>
					)}

					{book.primary_genre && (
						<div>
							<div className="flex items-center space-x-1 mb-1">
								<Tag className="w-4 h-4 text-gray-600 dark:text-gray-400" />
								<p className="text-gray-600 dark:text-gray-400 font-medium">
									Genere Principale
								</p>
							</div>
							<span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full font-medium">
								{book.primary_genre}
							</span>
						</div>
					)}

					<div>
						<p className="text-gray-600 dark:text-gray-400 font-medium mb-2">
							Generi
						</p>
						<div className="flex flex-wrap gap-2">
							{book.genres.map((genre, index) => (
								<span
									key={index}
									className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
								>
									{genre}
								</span>
							))}
						</div>
					</div>

					{/* Sezione Riassunto AI */}
					<div className="border-t border-gray-200 dark:border-gray-700 pt-4">
						<div className="flex items-center justify-between mb-3">
							<div className="flex items-center space-x-2">
								<BookOpen className="w-5 h-5 text-gray-600 dark:text-gray-400" />
								<p className="text-gray-600 dark:text-gray-400 font-medium">
									Riassunto AI
								</p>
								{summary && (
									<div className="flex items-center space-x-1">
										{isCached ? (
											<div className="flex items-center space-x-1 px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs">
												<Database className="w-3 h-3" />
												<span>Cache</span>
											</div>
										) : (
											<div className="flex items-center space-x-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-xs">
												<Zap className="w-3 h-3" />
												<span>Nuovo</span>
											</div>
										)}
									</div>
								)}
							</div>

							{!summary && !isLoadingSummary && (
								<button
									onClick={generateSummary}
									className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors text-sm"
								>
									<Sparkles className="w-4 h-4" />
									<span>Genera Riassunto</span>
								</button>
							)}
						</div>

						{isLoadingSummary && (
							<div className="flex items-center justify-center py-8">
								<Loader2 className="w-6 h-6 animate-spin text-gray-600 dark:text-gray-400 mr-2" />
								<span className="text-gray-600 dark:text-gray-400">
									{isCached
										? "Caricando dalla cache..."
										: "Generando riassunto..."}
								</span>
							</div>
						)}

						{summaryError && (
							<div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
								<p className="text-red-700 dark:text-red-400 text-sm">
									{summaryError}
								</p>
								<button
									onClick={generateSummary}
									className="mt-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm underline"
								>
									Riprova
								</button>
							</div>
						)}

						{summary && (
							<div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
								<div className="prose dark:prose-invert max-w-none">
									<ReactMarkdown>{summary}</ReactMarkdown>
								</div>
								<div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
									<div className="text-xs text-gray-500 dark:text-gray-400">
										{isCached
											? "🗄️ Riassunto recuperato dalla cache"
											: "✨ Riassunto generato dall'AI e salvato"}
									</div>
									<button
										onClick={resetSummary}
										className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm underline"
									>
										Nascondi riassunto
									</button>
								</div>
							</div>
						)}
					</div>

					<div className="pt-4 border-t border-gray-200 dark:border-gray-700">
						<p className="text-xs text-gray-500 dark:text-gray-400">
							Query di ricerca: {book.search_query}
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
