import { ReactNode } from "react";

export interface TabOption {
	id: string;
	label: string;
	icon: ReactNode;
}

interface TabSelectorProps {
	tabs: TabOption[];
	activeTab: string;
	onTabChange: (tabId: string) => void;
	className?: string;
}

export default function TabSelector({
	tabs,
	activeTab,
	onTabChange,
	className = "",
}: TabSelectorProps) {
	return (
		<div
			className={`flex space-x-1 mb-6 lg:mb-8 bg-gray-200 dark:bg-gray-800 p-1 rounded-lg w-full lg:w-fit overflow-hidden ${className}`}
		>
			{tabs.map((tab) => (
				<button
					key={tab.id}
					onClick={() => onTabChange(tab.id)}
					className={`flex items-center justify-center space-x-2 px-3 lg:px-4 py-2 rounded-md transition-colors flex-1 lg:flex-none ${
						activeTab === tab.id
							? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
							: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
					}`}
				>
					{tab.icon}
					<span className="text-sm lg:text-base">{tab.label}</span>
				</button>
			))}
		</div>
	);
}
