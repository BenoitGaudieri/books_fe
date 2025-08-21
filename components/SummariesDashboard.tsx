// components/SummariesDashboard.tsx
import { useState } from "react";
import { CacheStats } from "./CacheStats";
import { SavedSummaries } from "./SavedSummaries";
import { BarChart3, BookOpen, Settings } from "lucide-react";

type TabType = "stats" | "summaries";

export function SummariesDashboard() {
	const [activeTab, setActiveTab] = useState<TabType>("summaries");

	const tabs = [
		{
			id: "summaries" as TabType,
			label: "Riassunti Salvati",
			icon: BookOpen,
			description: "Visualizza e gestisci tutti i riassunti",
		},
		{
			id: "stats" as TabType,
			label: "Statistiche",
			icon: BarChart3,
			description: "Panoramica generale della cache",
		},
	];

	return (
		<div className="pb-6 space-y-6">
			{/* Header */}
			<div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
				<div className="flex items-center space-x-3 mb-4">
					<Settings className="w-8 h-8 text-blue-600 dark:text-blue-400" />
					<div>
						<h1 className="text-2xl font-bold text-gray-900 dark:text-white">
							Dashboard Riassunti
						</h1>
						<p className="text-gray-600 dark:text-gray-400">
							Gestisci e monitora i riassunti generati dall'AI
						</p>
					</div>
				</div>

				{/* Tabs */}
				<div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
					{tabs.map((tab) => {
						const Icon = tab.icon;
						return (
							<button
								key={tab.id}
								onClick={() => setActiveTab(tab.id)}
								className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-colors ${
									activeTab === tab.id
										? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm"
										: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
								}`}
							>
								<Icon className="w-5 h-5" />
								<span className="font-medium">{tab.label}</span>
							</button>
						);
					})}
				</div>

				{/* Tab Description */}
				<div className="mt-4">
					<p className="text-sm text-gray-600 dark:text-gray-400">
						{tabs.find((tab) => tab.id === activeTab)?.description}
					</p>
				</div>
			</div>

			{/* Content */}
			<div className="min-h-[600px]">
				{activeTab === "stats" && (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						<div className="md:col-span-2 lg:col-span-2">
							{/* Placeholder per altre statistiche future */}
							<div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 h-full">
								<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
									Statistiche Avanzate
								</h3>
								<div className="space-y-4">
									<div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
										<h4 className="font-medium text-gray-900 dark:text-white mb-2">
											Performance Cache
										</h4>
										<p className="text-sm text-gray-600 dark:text-gray-400">
											Le statistiche avanzate saranno
											disponibili a breve. Include
											metriche di hit rate, tempi di
											risposta e analisi dei pattern di
											utilizzo.
										</p>
									</div>
									<div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
										<h4 className="font-medium text-gray-900 dark:text-white mb-2">
											Autori più Richiesti
										</h4>
										<p className="text-sm text-gray-600 dark:text-gray-400">
											Visualizzazione degli autori con più
											riassunti generati e le tendenze di
											ricerca.
										</p>
									</div>
									<div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
										<h4 className="font-medium text-gray-900 dark:text-white mb-2">
											Cronologia Richieste
										</h4>
										<p className="text-sm text-gray-600 dark:text-gray-400">
											Grafici temporali delle richieste di
											riassunti e utilizzo del sistema.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{activeTab === "summaries" && <SavedSummaries />}
			</div>
		</div>
	);
}
