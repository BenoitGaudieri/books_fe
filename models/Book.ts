export interface BookData {
	total_books: number;
	books: Book[];
}

export interface Book {
	title: string;
	author: string;
	description: string;
	genres: string[];
	search_query: string;
	rating: number;
	year?: number;
	series?: string;
	primary_genre?: string;
}

export interface GenreStats {
	genre: string;
	count: number;
	avgRating: number;
	books: Book[];
}

export interface AuthorStats {
	author: string;
	bookCount: number;
	avgRating: number;
	books: Book[];
}

export enum Genre {
	Adventure = "Adventure",
	Autobiography = "Autobiography",
	Biography = "Biography",
	BodyMindSpirit = "Body, Mind & Spirit",
	Fantasy = "Fantasy",
	Fiction = "Fiction",
	HistoricalFiction = "Historical Fiction",
	Mystery = "Mystery",
	Romance = "Romance",
	ScienceFiction = "Science Fiction",
	SelfHelp = "Self-help",
	YoungAdult = "Young Adult",
}
