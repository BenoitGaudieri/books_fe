export interface BookSummary {
	id: string;
	bookId: number;
	content: string;
	provider: "openai" | "anthropic" | "custom";
	model: string;
	createdAt: string;
	updatedAt: string;
	status: "pending" | "completed" | "failed";
	metadata?: {
		promptUsed?: string;
		tokensUsed?: number;
		processingTime?: number;
		confidence?: number;
	};
}

export interface SummaryGenerationRequest {
	bookId: number;
	provider?: "openai" | "anthropic";
	model?: string;
	customPrompt?: string;
	length?: "short" | "medium" | "long";
	style?: "formal" | "casual" | "academic";
}

export interface SummaryStats {
	totalSummaries: number;
	pendingSummaries: number;
	completedSummaries: number;
	failedSummaries: number;
	averageProcessingTime: number;
	providerUsage: Record<string, number>;
}
