import { BookSummary } from "./summary";

export interface Book {
	id: number;
	title: string;
	author: string;
	description: string;
	genres: string[];
	search_query: string;
	rating?: number;
	year?: number;
	series?: string;
	primary_genre?: string;
}

export interface BookWithSummary extends Book {
	summary?: BookSummary;
}
