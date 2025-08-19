import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const { searchQuery, bookTitle, author } = await request.json();

		if (!searchQuery) {
			return NextResponse.json(
				{ error: "Search query is required" },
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

		const prompt = `Crea un riassunto completo e dettagliato del libro "${bookTitle}" di ${author}. 

STRUTTURA RICHIESTA:
1. **Trama principale**: Descrivi la storia principale, gli eventi chiave e lo sviluppo narrativo
2. **Personaggi principali**: Presenta i protagonisti e il loro sviluppo nel corso della storia
3. **Temi centrali**: Analizza i temi principali e i messaggi dell'opera
4. **Stile narrativo**: Descrivi lo stile dell'autore e le tecniche narrative utilizzate
5. **Importanza e impatto**: Spiega perché questo libro è significativo e il suo impatto letterario/culturale

REQUISITI:
- Scrivi un riassunto di almeno 400-500 parole
- Usa un tono professionale ma accessibile
- Evita spoiler maggiori ma fornisci dettagli sufficienti
- Concludi il riassunto con una frase completa
- Non interrompere mai il testo a metà frase

Query di ricerca originale: "${searchQuery}"`;

		const response = await fetch(
			"https://api.openai.com/v1/chat/completions",
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${openaiApiKey}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					model: "gpt-3.5-turbo",
					messages: [
						{
							role: "system",
							content:
								"Sei un esperto critico letterario specializzato in riassunti dettagliati e completi. Scrivi sempre riassunti che terminano con frasi complete e non vengono mai interrotti a metà. La qualità e completezza del contenuto sono fondamentali.",
						},
						{
							role: "user",
							content: prompt,
						},
					],
					max_tokens: 1200, // Aumentato significativamente
					temperature: 0.6, // Leggermente ridotto per più coerenza
					presence_penalty: 0.1, // Evita ripetizioni
					frequency_penalty: 0.1, // Incoraggia varietà lessicale
				}),
			}
		);

		if (!response.ok) {
			const errorData = await response.json();
			console.error("OpenAI API Error:", errorData);
			return NextResponse.json(
				{ error: "Failed to generate summary" },
				{ status: response.status }
			);
		}

		const data = await response.json();
		let summary = data.choices[0]?.message?.content;

		if (!summary) {
			return NextResponse.json(
				{ error: "No summary generated" },
				{ status: 500 }
			);
		}

		// Verifica se il riassunto è stato troncato e rimuovi frasi incomplete
		summary = summary.trim();

		// Se l'ultimo carattere non è un punto, cerca l'ultimo punto e taglia lì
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

		console.log("Generated summary length:", summary.length);
		console.log("Generated summary:", summary);

		return NextResponse.json({ summary });
	} catch (error) {
		console.error("Error generating book summary:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
