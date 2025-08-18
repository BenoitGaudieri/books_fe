import { Book } from "@/models/Book";
import { Star, Calendar, Tag } from "lucide-react";

interface BookCardProps {
	book: Book;
	onClick?: () => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
	return (
		<div
			className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-4 cursor-pointer border border-gray-200 dark:border-gray-700"
			onClick={onClick}
		>
			<div className="flex flex-col h-full">
				<div className="flex-1">
					<h3 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2 mb-2">
						{book.title}
					</h3>
					<p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
						by {book.author}
					</p>
					{/* <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3 mb-3">
						{book.description}
					</p> */}
				</div>

				<div className="space-y-2">
					<div className="flex items-center justify-between">
						<div className="flex items-center space-x-1">
							<Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
							<span className="font-medium text-gray-900 dark:text-white">
								{book.rating}
							</span>
						</div>
						{book.year && (
							<div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
								<Calendar className="w-4 h-4" />
								<span className="text-sm">{book.year}</span>
							</div>
						)}
					</div>

					{book.primary_genre && (
						<div className="flex items-center space-x-1">
							<Tag className="w-4 h-4 text-gray-500 dark:text-gray-400" />
							<span className="text-sm text-gray-600 dark:text-gray-400">
								{book.primary_genre}
							</span>
						</div>
					)}

					{book.series && (
						<p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
							{book.series}
						</p>
					)}

					<div className="flex flex-wrap gap-1 mt-2">
						{book.genres.slice(0, 3).map((genre, index) => (
							<span
								key={index}
								className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
							>
								{genre}
							</span>
						))}
						{book.genres.length > 3 && (
							<span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs rounded-full">
								+{book.genres.length - 3}
							</span>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
