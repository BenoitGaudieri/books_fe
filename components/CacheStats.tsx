// components/CacheStats.tsx
import { useState, useEffect } from "react";
import { Database, BarChart3, RefreshCw } from "lucide-react";

interface CacheStats {
	total: number;
	error?: string;
}

export function CacheStats() {
	const [stats, setStats] = useState<CacheStats>({ total: 0 });
	const [isLoading, setIsLoading] = useState(false);

	const fetchStats = async () => {
		setIsLoading(true);
		try {
			const response = await fetch("/api/book-summary/stats");
			const data = await response.json();
			setStats(data);
		} catch (error) {
			console.error("Error fetching stats:", error);
			setStats({ total: 0, error: "Errore nel caricamento statistiche" });
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchStats();
	}, []);

	return (
		<div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
			<div className="flex items-center justify-between mb-3">
				<div className="flex items-center space-x-2">
					<Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
					<h3 className="font-semibold text-gray-900 dark:text-white">
						Cache Riassunti
					</h3>
				</div>
				<button
					onClick={fetchStats}
					disabled={isLoading}
					className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors disabled:opacity-50"
				>
					<RefreshCw
						className={`w-4 h-4 text-gray-500 dark:text-gray-400 ${
							isLoading ? "animate-spin" : ""
						}`}
					/>
				</button>
			</div>

			<div className="space-y-2">
				<div className="flex items-center space-x-2">
					<BarChart3 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
					<span className="text-sm text-gray-600 dark:text-gray-400">
						Riassunti salvati:
					</span>
					<span className="font-semibold text-gray-900 dark:text-white">
						{stats.total}
					</span>
				</div>

				{stats.error && (
					<p className="text-xs text-red-600 dark:text-red-400">
						{stats.error}
					</p>
				)}

				<div className="text-xs text-gray-500 dark:text-gray-400">
					I riassunti vengono salvati automaticamente per velocizzare
					le richieste future
				</div>
			</div>
		</div>
	);
}
