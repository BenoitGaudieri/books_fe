// app/api/book-summary/summaries/route.ts
import { NextRequest, NextResponse } from "next/server";
import { BookSummaryService } from "@/lib/bookSummaryService";

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);

		// Parametri di paginazione
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "20");

		// Parametri di filtro e ordinamento
		const search = searchParams.get("search") || undefined;
		const sortBy =
			(searchParams.get("sortBy") as
				| "created_at"
				| "updated_at"
				| "title"
				| "author") || "created_at";
		const sortOrder =
			(searchParams.get("sortOrder") as "asc" | "desc") || "desc";

		// Validazione parametri
		if (page < 1 || limit < 1 || limit > 100) {
			return NextResponse.json(
				{ error: "Invalid pagination parameters" },
				{ status: 400 }
			);
		}

		const result = await BookSummaryService.getPaginatedSummaries(
			page,
			limit,
			{ search, sortBy, sortOrder }
		);

		if (!result) {
			return NextResponse.json(
				{ error: "Failed to fetch summaries" },
				{ status: 500 }
			);
		}

		return NextResponse.json(result);
	} catch (error) {
		console.error("Error in summaries API:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}

export async function DELETE(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const id = searchParams.get("id");

		if (!id) {
			return NextResponse.json(
				{ error: "Summary ID is required" },
				{ status: 400 }
			);
		}

		const success = await BookSummaryService.deleteSummary(id);

		if (!success) {
			return NextResponse.json(
				{ error: "Failed to delete summary" },
				{ status: 500 }
			);
		}

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Error deleting summary:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
