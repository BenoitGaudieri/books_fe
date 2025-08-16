import { GenreStats } from "@/models/Book";
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	PieChart,
	Pie,
	Cell,
} from "recharts";

interface StatsChartsProps {
	genreStats: GenreStats[];
	ratingDistribution: { [rating: string]: number };
	yearData: { [year: number]: number };
}

const COLORS = [
	"#8884d8",
	"#82ca9d",
	"#ffc658",
	"#ff7300",
	"#00ff00",
	"#ff00ff",
	"#00ffff",
	"#ffff00",
	"#ff0000",
	"#0000ff",
];

export function StatsCharts({
	genreStats,
	ratingDistribution,
	yearData,
}: StatsChartsProps) {
	const topGenres = genreStats.slice(0, 10);

	const ratingData = Object.entries(ratingDistribution).map(
		([range, count]) => ({
			range,
			count,
		})
	);

	const recentYearsData = Object.entries(yearData)
		.filter(([year]) => parseInt(year) >= 2000)
		.map(([year, count]) => ({
			year: parseInt(year),
			count,
		}))
		.sort((a, b) => a.year - b.year);

	return (
		<div className="space-y-8">
			<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
					Top 10 Generi per Numero di Libri
				</h3>
				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={topGenres}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis
							dataKey="genre"
							angle={-45}
							textAnchor="end"
							height={80}
							fontSize={12}
						/>
						<YAxis />
						<Tooltip
							formatter={(value, name) => [
								value,
								"Numero di libri",
							]}
							labelFormatter={(label) => `Genere: ${label}`}
						/>
						<Bar dataKey="count" fill="#8884d8" />
					</BarChart>
				</ResponsiveContainer>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
				<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Distribuzione Valutazioni
					</h3>
					<ResponsiveContainer width="100%" height={250}>
						<PieChart>
							<Pie
								data={ratingData}
								cx="50%"
								cy="50%"
								labelLine={false}
								label={({ range, percent }) =>
									`${range}: ${((percent || 0) * 100).toFixed(
										0
									)}%`
								}
								outerRadius={80}
								fill="#8884d8"
								dataKey="count"
							>
								{ratingData.map((entry, index) => (
									<Cell
										key={`cell-${index}`}
										fill={COLORS[index % COLORS.length]}
									/>
								))}
							</Pie>
							<Tooltip
								formatter={(value) => [
									value,
									"Numero di libri",
								]}
							/>
						</PieChart>
					</ResponsiveContainer>
				</div>

				{recentYearsData.length > 0 && (
					<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
						<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
							Libri per Anno (dal 2000)
						</h3>
						<ResponsiveContainer width="100%" height={250}>
							<BarChart data={recentYearsData}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="year" fontSize={12} />
								<YAxis />
								<Tooltip
									formatter={(value) => [
										value,
										"Numero di libri",
									]}
									labelFormatter={(label) => `Anno: ${label}`}
								/>
								<Bar dataKey="count" fill="#82ca9d" />
							</BarChart>
						</ResponsiveContainer>
					</div>
				)}
			</div>

			<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
					Rating Medio per Genere (Top 10)
				</h3>
				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={topGenres}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis
							dataKey="genre"
							angle={-45}
							textAnchor="end"
							height={80}
							fontSize={12}
						/>
						<YAxis domain={[0, 5]} />
						<Tooltip
							formatter={(value) => [value, "Rating medio"]}
							labelFormatter={(label) => `Genere: ${label}`}
						/>
						<Bar dataKey="avgRating" fill="#ffc658" />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}
