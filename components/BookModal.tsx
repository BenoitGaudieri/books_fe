import { Book } from "@/models/Book";
import { X, Star, Calendar, Tag, BookOpen } from "lucide-react";

interface BookModalProps {
	book: Book | null;
	isOpen: boolean;
	onClose: () => void;
}

export function BookModal({ book, isOpen, onClose }: BookModalProps) {
	if (!isOpen || !book) return null;

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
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

					<div>
						<div className="flex items-center space-x-1 mb-2">
							{/* <BookOpen className="w-4 h-4 text-gray-600 dark:text-gray-400" /> */}
							{/* <p className="text-gray-600 dark:text-gray-400 font-medium">
								Descrizione
							</p> */}
						</div>
						{/* <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
							{book.description}
						</p> */}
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
