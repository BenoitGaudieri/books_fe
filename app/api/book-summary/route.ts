// app/api/book-summary/route.ts
import { NextRequest, NextResponse } from "next/server";
import { BookSummaryService } from "@/lib/bookSummaryService";

export async function POST(request: NextRequest) {
	console.log("=== BOOK SUMMARY API START ===");

	try {
		console.log("1. Parsing request body...");
		const { searchQuery, bookTitle, author } = await request.json();
		console.log("Request data:", { searchQuery, bookTitle, author });

		if (!searchQuery || !bookTitle || !author) {
			console.log("ERROR: Missing required fields");
			return NextResponse.json(
				{ error: "Search query, book title, and author are required" },
				{ status: 400 }
			);
		}

		console.log("2. Checking for existing summary in database...");
		const cachedSummary = await BookSummaryService.getCachedSummary(
			bookTitle,
			author,
			searchQuery
		);

		if (cachedSummary) {
			console.log("✅ Found cached summary, returning from database");
			return NextResponse.json({
				summary: cachedSummary,
				cached: true,
				message: "Summary retrieved from cache",
			});
		}

		console.log("3. No cached summary found, generating new one...");
		console.log("4. Checking OpenAI API key...");
		const openaiApiKey = process.env.OPENAI_API_KEY;
		if (!openaiApiKey) {
			console.log("ERROR: OpenAI API key not found in environment");
			return NextResponse.json(
				{ error: "OpenAI API key not configured" },
				{ status: 500 }
			);
		}
		console.log("OpenAI API key found, length:", openaiApiKey.length);

		const model = process.env.OPENAI_MODEL ?? "gpt-4o";

		console.log("5. Preparing prompt...");
		const prompt = `Crea un riassunto completo e aggiornato del libro "${bookTitle}" di ${author}.

SE NON sei sicuro di conoscere il contenuto o il libro è molto recente, usa lo strumento di **web search** per cercare trame, recensioni autorevoli e note dell'editore. Incrocia le fonti e indica quelle più affidabili.

STRUTTURA RICHIESTA:
1) Trama principale — eventi chiave e sviluppo narrativo
2) Personaggi principali — ruoli e archi evolutivi
3) Temi centrali — messaggi e sottotesti
4) Stile narrativo — voce, tecnica, costruzione
5) Importanza e impatto — ricezione critica e contesto culturale

REQUISITI DI STILE:
- 400–600 parole
- Tono professionale ma accessibile
- Evita spoiler rilevanti, ma sii concreto
- Concludi SEMPRE con una frase completa
- Al termine aggiungi "Fonti:" con 3–5 link (titolo + URL) dalle ricerche effettuate

Query di ricerca originale: "${searchQuery}"`;

		console.log(
			"6. Preparing OpenAI request (Responses API + Web Search)..."
		);
		const requestBody = {
			model,
			input: [
				{
					role: "system",
					content:
						"Sei un esperto critico letterario. Se necessario usa lo strumento 'web_search' per confermare dati e integrare informazioni recenti. Riporta fonti alla fine.",
				},
				{
					role: "user",
					content: prompt,
				},
			],
			tools: [
				{
					type: "web_search",
				},
			],
			tool_choice: "auto",
			temperature: 0.6,
			max_output_tokens: 1200,
		};

		console.log("7. Making request to OpenAI (Responses API)...");
		const response = await fetch("https://api.openai.com/v1/responses", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${openaiApiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(requestBody),
		});

		console.log("8. OpenAI response status:", response.status);

		if (!response.ok) {
			console.log("ERROR: OpenAI API request failed");
			let errorData;
			try {
				errorData = await response.json();
				console.log(
					"OpenAI error details:",
					JSON.stringify(errorData, null, 2)
				);
			} catch (parseError) {
				console.log(
					"ERROR: Could not parse OpenAI error response:",
					parseError
				);
				const textResponse = await response.text();
				console.log("Raw error response:", textResponse);
			}

			return NextResponse.json(
				{
					error: `OpenAI API Error: ${response.status} - ${response.statusText}`,
				},
				{ status: response.status }
			);
		}

		console.log("9. Parsing OpenAI response...");
		let data: any;
		try {
			data = await response.json();
			console.log("OpenAI response parsed successfully");
		} catch (parseError) {
			console.log(
				"ERROR: Could not parse OpenAI success response:",
				parseError
			);
			const textResponse = await response.text();
			console.log("Raw success response:", textResponse);
			return NextResponse.json(
				{ error: "Failed to parse OpenAI response" },
				{ status: 500 }
			);
		}

		let summary: string =
			data?.output_text ??
			(Array.isArray(data?.output)
				? data.output
						.flatMap((o: any) => o?.content ?? [])
						.filter(
							(c: any) =>
								c?.type === "output_text" || c?.type === "text"
						)
						.map((c: any) => c?.text)
						.join("\n")
				: "") ??
			"";

		console.log("10. Summary extracted, length:", summary?.length || 0);

		if (!summary) {
			console.log("ERROR: No summary in OpenAI response");
			return NextResponse.json(
				{ error: "No summary generated" },
				{ status: 500 }
			);
		}

		console.log("11. Processing summary...");
		summary = processSummary(summary);

		console.log("12. Saving summary to database...");
		const savedSummary = await BookSummaryService.saveAndReturn(
			bookTitle,
			author,
			searchQuery,
			summary
		);

		console.log("13. Returning successful response with new summary");
		return NextResponse.json({
			summary: savedSummary,
			cached: false,
			message: "New summary generated and saved",
		});
	} catch (error: any) {
		console.log("=== CRITICAL ERROR ===");
		console.error("Error details:", error);

		return NextResponse.json(
			{
				error: `Internal server error: ${
					error?.message || "Unknown error"
				}`,
			},
			{ status: 500 }
		);
	} finally {
		console.log("=== BOOK SUMMARY API END ===");
	}
}

// Funzione helper per processare e pulire il riassunto
function processSummary(summary: string): string {
	console.log("Processing summary...");

	if (!summary) {
		return "";
	}

	summary = summary.trim();

	if (
		!summary.endsWith(".") &&
		!summary.endsWith("!") &&
		!summary.endsWith("?")
	) {
		const lastSentenceEnd = Math.max(
			summary.lastIndexOf("."),
			summary.lastIndexOf("!"),
			summary.lastIndexOf("?")
		);

		if (lastSentenceEnd > 0) {
			summary = summary.substring(0, lastSentenceEnd + 1);
		}
	}

	return summary;
}
