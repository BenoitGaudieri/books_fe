// app/api/course-books/route.ts
import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";
import { Book } from "@/models/Book";

interface CourseBookResult {
	index: number;
	title: string;
	author: string;
	relevance: string;
}

interface AIResponse {
	books: CourseBookResult[];
}

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);
	const course = searchParams.get("course")?.trim();
	const limit = Math.min(parseInt(searchParams.get("limit") ?? "10"), 30);

	if (!course) {
		return NextResponse.json(
			{ error: "Il parametro 'course' è obbligatorio" },
			{ status: 400 }
		);
	}

	const openaiApiKey = process.env.OPENAI_API_KEY;
	if (!openaiApiKey) {
		return NextResponse.json(
			{ error: "OpenAI API key not configured" },
			{ status: 500 }
		);
	}

	// Leggi il catalogo libri dal JSON locale
	let allBooks: Book[];
	try {
		const filePath = join(process.cwd(), "public", "data", "all_books_flat.json");
		const raw = readFileSync(filePath, "utf-8");
		const data = JSON.parse(raw);
		allBooks = data.books as Book[];
	} catch {
		return NextResponse.json(
			{ error: "Impossibile caricare il catalogo libri" },
			{ status: 500 }
		);
	}

	// Catalogo compatto: indice | titolo - autore [generi]
	const catalog = allBooks
		.map(
			(b, i) =>
				`${i}|${b.title} - ${b.author} [${(b.genres ?? []).join(", ")}]`
		)
		.join("\n");

	const prompt = `Sei un esperto bibliografico. Ti viene fornito un elenco di libri nel formato:
indice|Titolo - Autore [generi]

Seleziona i ${limit} libri più appropriati per un corso universitario/professionale dal titolo: "${course}"

Considera rilevanza tematica, livello accademico, genere e utilità didattica.

Rispondi SOLO con un JSON valido in questo formato (nessun testo prima o dopo):
{
  "books": [
    { "index": <numero>, "title": "<titolo>", "author": "<autore>", "relevance": "<spiegazione breve in italiano>" }
  ]
}

CATALOGO:
${catalog}`;

	const model = process.env.OPENAI_MODEL ?? "gpt-4o";

	let data: any;
	try {
		const response = await fetch("https://api.openai.com/v1/responses", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${openaiApiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				model,
				input: [{ role: "user", content: prompt }],
				temperature: 0.3,
				max_output_tokens: 2000,
			}),
		});

		if (!response.ok) {
			const err = await response.json().catch(() => ({}));
			console.error("OpenAI error:", err);
			return NextResponse.json(
				{ error: `OpenAI API error: ${response.status}` },
				{ status: response.status }
			);
		}

		data = await response.json();
	} catch (err) {
		console.error("Fetch error:", err);
		return NextResponse.json(
			{ error: "Errore nella chiamata all'AI" },
			{ status: 500 }
		);
	}

	// Estrai il testo dalla risposta OpenAI Responses API
	let rawText: string =
		data?.output_text ??
		(Array.isArray(data?.output)
			? data.output
					.flatMap((o: any) => o?.content ?? [])
					.filter(
						(c: any) => c?.type === "output_text" || c?.type === "text"
					)
					.map((c: any) => c?.text)
					.join("")
			: "");

	// Parsa il JSON dalla risposta
	let aiResult: AIResponse;
	try {
		// Rimuovi eventuali backtick o testo extra attorno al JSON
		const jsonMatch = rawText.match(/\{[\s\S]*\}/);
		if (!jsonMatch) throw new Error("Nessun JSON trovato nella risposta");
		aiResult = JSON.parse(jsonMatch[0]);
	} catch (err) {
		console.error("JSON parse error:", err, "\nRaw text:", rawText);
		return NextResponse.json(
			{ error: "L'AI ha restituito una risposta non valida" },
			{ status: 500 }
		);
	}

	// Mappa gli indici ai libri originali
	const results = aiResult.books
		.filter((r) => r.index >= 0 && r.index < allBooks.length)
		.map((r) => ({
			...allBooks[r.index],
			relevance: r.relevance,
		}));

	return NextResponse.json({
		course,
		total: results.length,
		books: results,
	});
}
