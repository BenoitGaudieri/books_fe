import { Book } from "@/models/Book";
import { Star, Calendar, Tag, BookOpen } from "lucide-react";

interface BookListItemProps {
	book: Book;
	onClick?: () => void;
}

export function BookListItem({ book, onClick }: BookListItemProps) {
	const renderStars = (rating: number) => {
		const stars = [];
		const fullStars = Math.floor(rating);
		const hasHalfStar = rating % 1 !== 0;

		for (let i = 0; i < fullStars; i++) {
			stars.push(
				<Star
					key={i}
					className="w-4 h-4 fill-yellow-400 text-yellow-400"
				/>
			);
		}

		if (hasHalfStar) {
			stars.push(
				<Star
					key="half"
					className="w-4 h-4 fill-yellow-200 text-yellow-400"
				/>
			);
		}

		const emptyStars = 5 - Math.ceil(rating);
		for (let i = 0; i < emptyStars; i++) {
			stars.push(
				<Star
					key={`empty-${i}`}
					className="w-4 h-4 text-gray-300 dark:text-gray-600"
				/>
			);
		}

		return stars;
	};

	return (
		<div
			className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow duration-200 cursor-pointer p-3 lg:p-4"
			onClick={onClick}
		>
			<div className="flex items-start space-x-3 lg:space-x-4">
				{/* Book Icon */}
				<div className="flex-shrink-0">
					<div className="w-12 h-16 lg:w-16 lg:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
						<BookOpen className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
					</div>
				</div>

				{/* Book Info */}
				<div className="flex-1 min-w-0">
					<div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
						<div className="flex-1 min-w-0 lg:mr-4">
							<h3 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1">
								{book.title}
							</h3>
							<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 mb-2">
								di{" "}
								<span className="font-medium">
									{book.author}
								</span>
							</p>

							{/* Series info if available */}
							{book.series && (
								<p className="text-xs lg:text-sm text-gray-500 dark:text-gray-500 mb-2">
									Serie: {book.series}
								</p>
							)}
						</div>

						{/* Rating and Year */}
						<div className="flex flex-row lg:flex-col items-start lg:items-end space-x-4 lg:space-x-0 lg:space-y-2 flex-shrink-0 mt-2 lg:mt-0">
							<div className="flex items-center space-x-1">
								{renderStars(book.rating)}
								<span className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
									{book.rating.toFixed(1)}
								</span>
							</div>

							{book.year && (
								<div className="flex items-center text-gray-500 dark:text-gray-400">
									<Calendar className="w-4 h-4 mr-1" />
									<span className="text-sm">{book.year}</span>
								</div>
							)}
						</div>
					</div>

					{/* Genres */}
					{book.genres && book.genres.length > 0 && (
						<div className="mt-2 lg:mt-3">
							<div className="flex items-start lg:items-center space-x-2 flex-wrap gap-1">
								<Tag className="w-3 h-3 lg:w-4 lg:h-4 text-gray-400 flex-shrink-0 mt-1 lg:mt-0" />
								<div className="flex flex-wrap gap-1">
									{book.genres
										.slice(0, 3)
										.map((genre, index) => (
											<span
												key={index}
												className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs"
											>
												{genre}
											</span>
										))}
									{book.genres.length > 3 && (
										<span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
											+{book.genres.length - 3} altri
										</span>
									)}
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
