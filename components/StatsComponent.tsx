import { useBooksData } from "@/hooks/useBooksData";
import { BarChart, BookOpen, TrendingUp } from "lucide-react";
import React from "react";
import { StatsCharts } from "./StatsCharts";
import { CacheStats } from "./CacheStats";
import { SummariesDashboard } from "./SummariesDashboard";
import { SavedSummaries } from "./SavedSummaries";

function StatsComponent() {
	const { allBooks, genreStats, authorStats, yearData, ratingDistribution } =
		useBooksData();

	return (
		<div className="space-y-6 lg:space-y-8">
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
				<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6">
					<div className="flex items-center space-x-3">
						<BookOpen className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600" />
						<div>
							<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
								{allBooks.length.toLocaleString()}
							</p>
							<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
								Libri Totali
							</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6">
					<div className="flex items-center space-x-3">
						<TrendingUp className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
						<div>
							<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
								{genreStats.length}
							</p>
							<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
								Generi Unici
							</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 lg:p-6 sm:col-span-2 lg:col-span-1">
					<div className="flex items-center space-x-3">
						<BarChart className="w-6 h-6 lg:w-8 lg:h-8 text-purple-600" />
						<div>
							<p className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
								{authorStats.length.toLocaleString()}
							</p>
							<p className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
								Autori Unici
							</p>
						</div>
					</div>
				</div>
			</div>

			<CacheStats />

			<SavedSummaries />

			{/* <SummariesDashboard /> */}

			<StatsCharts
				genreStats={genreStats}
				ratingDistribution={ratingDistribution}
				yearData={yearData}
			/>
		</div>
	);
}

export default StatsComponent;
