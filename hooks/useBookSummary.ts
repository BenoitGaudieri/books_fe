// hooks/useBookSummary.ts
import { useState, useCallback } from "react";
import { Book } from "@/models/Book";

interface SummaryResponse {
	summary: string;
	cached?: boolean;
	message?: string;
	error?: string;
}

interface UseBookSummaryReturn {
	summary: string;
	isLoading: boolean;
	error: string;
	isCached: boolean;
	generateSummary: (book: Book) => Promise<void>;
	resetSummary: () => void;
}

export function useBookSummary(): UseBookSummaryReturn {
	const [summary, setSummary] = useState<string>("");
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string>("");
	const [isCached, setIsCached] = useState<boolean>(false);

	const generateSummary = useCallback(async (book: Book) => {
		if (!book.search_query) {
			setError("Query di ricerca non disponibile");
			return;
		}

		setIsLoading(true);
		setError("");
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

			const data: SummaryResponse = await response.json();

			if (!response.ok) {
				throw new Error(
					data.error || "Errore nella generazione del riassunto"
				);
			}

			setSummary(data.summary);
			setIsCached(data.cached || false);
		} catch (err) {
			console.error("Error generating summary:", err);
			setError(
				err instanceof Error
					? err.message
					: "Errore nella generazione del riassunto"
			);
		} finally {
			setIsLoading(false);
		}
	}, []);

	const resetSummary = useCallback(() => {
		setSummary("");
		setError("");
		setIsCached(false);
	}, []);

	return {
		summary,
		isLoading,
		error,
		isCached,
		generateSummary,
		resetSummary,
	};
}
