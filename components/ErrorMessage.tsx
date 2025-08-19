import React from "react";

function ErrorMessage({ error }: { error: string }) {
	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
			<div className="text-center">
				<p className="text-red-600 dark:text-red-400 mb-4">
					Errore nel caricamento: {error}
				</p>
				<button
					onClick={() => window.location.reload()}
					className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
				>
					Riprova
				</button>
			</div>
		</div>
	);
}

export default ErrorMessage;
