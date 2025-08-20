// app/api/book-summary/stats/route.ts
import { NextResponse } from "next/server";
import { BookSummaryService } from "@/lib/bookSummaryService";

export async function GET() {
	try {
		const stats = await BookSummaryService.getStats();
		return NextResponse.json(stats);
	} catch (error) {
		console.error("Error fetching stats:", error);
		return NextResponse.json(
			{ error: "Failed to fetch stats" },
			{ status: 500 }
		);
	}
}
