// lib/bookSummaryService.ts
import {
	supabaseAdmin,
	BookSummaryRecord,
	BookSummaryInsert,
} from "./supabase";

export class BookSummaryService {
	/**
	 * Cerca un riassunto esistente nel database
	 */
	static async findExistingSummary(
		title: string,
		author: string
	): Promise<BookSummaryRecord | null> {
		console.log("🔍 Searching for existing summary:", { title, author });

		try {
			const { data, error } = await supabaseAdmin
				.from("book_summaries")
				.select("*")
				.eq("title", title.trim())
				.eq("author", author.trim())
				.single();

			if (error && error.code !== "PGRST116") {
				// PGRST116 = no rows found
				console.error("❌ Error searching summary:", error);
				return null;
			}

			if (data) {
				console.log("✅ Found existing summary:", data.id);
				return data;
			}

			console.log("ℹ️ No existing summary found");
			return null;
		} catch (error) {
			console.error("❌ Exception searching summary:", error);
			return null;
		}
	}

	/**
	 * Salva un nuovo riassunto nel database
	 */
	static async saveSummary(
		summaryData: BookSummaryInsert
	): Promise<BookSummaryRecord | null> {
		console.log("💾 Saving new summary:", {
			title: summaryData.title,
			author: summaryData.author,
		});

		try {
			const { data, error } = await supabaseAdmin
				.from("book_summaries")
				.insert([summaryData])
				.select()
				.single();

			if (error) {
				console.error("❌ Error saving summary:", error);
				return null;
			}

			console.log("✅ Summary saved successfully:", data.id);
			return data;
		} catch (error) {
			console.error("❌ Exception saving summary:", error);
			return null;
		}
	}

	/**
	 * Cerca per search_query (fallback method)
	 */
	static async findBySearchQuery(
		searchQuery: string
	): Promise<BookSummaryRecord | null> {
		console.log("🔍 Searching by query:", searchQuery);

		try {
			const { data, error } = await supabaseAdmin
				.from("book_summaries")
				.select("*")
				.eq("search_query", searchQuery.trim())
				.single();

			if (error && error.code !== "PGRST116") {
				console.error("❌ Error searching by query:", error);
				return null;
			}

			return data || null;
		} catch (error) {
			console.error("❌ Exception searching by query:", error);
			return null;
		}
	}

	/**
	 * Metodo principale: cerca esistente o null
	 */
	static async getCachedSummary(
		title: string,
		author: string,
		searchQuery?: string
	): Promise<string | null> {
		// Prima prova con title + author (più preciso)
		let existing = await this.findExistingSummary(title, author);

		// Se non trova e c'è la search_query, prova con quella
		if (!existing && searchQuery) {
			existing = await this.findBySearchQuery(searchQuery);
		}

		return existing ? existing.summary : null;
	}

	/**
	 * Salva e ritorna il riassunto
	 */
	static async saveAndReturn(
		title: string,
		author: string,
		searchQuery: string,
		summary: string
	): Promise<string> {
		const saved = await this.saveSummary({
			title: title.trim(),
			author: author.trim(),
			search_query: searchQuery.trim(),
			summary: summary.trim(),
		});

		return saved ? saved.summary : summary;
	}

	/**
	 * Statistiche opzionali
	 */
	static async getStats() {
		try {
			const { count, error } = await supabaseAdmin
				.from("book_summaries")
				.select("*", { count: "exact", head: true });

			if (error) {
				console.error("Error getting stats:", error);
				return { total: 0, error: error.message };
			}

			return { total: count || 0 };
		} catch (error) {
			console.error("Exception getting stats:", error);
			return { total: 0, error: "Unknown error" };
		}
	}
}
