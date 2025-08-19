"use client";

import { useState, useEffect } from "react";

const CORRECT_PASSWORD = "idi-books2025";
const AUTH_KEY = "idi-books_auth";

function PasswordGate({ children }: { children: React.ReactNode }) {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	useEffect(() => {
		const auth = localStorage.getItem(AUTH_KEY);
		if (auth === "true") {
			setIsAuthenticated(true);
		}
	}, []);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (password === CORRECT_PASSWORD) {
			localStorage.setItem(AUTH_KEY, "true");
			setIsAuthenticated(true);
			setError("");
		} else {
			setError("Password non corretta");
		}
	};

	if (isAuthenticated) {
		return children;
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
			<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
				<div className="mb-8 text-center">
					<h1 className="text-2xl font-bold mb-2">Area Riservata</h1>
					<p className="text-gray-600">
						Inserisci la password per accedere
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Password"
							className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-800"
						/>
						{error && (
							<p className="text-red-500 text-sm mt-1">{error}</p>
						)}
					</div>
					<button
						type="submit"
						className="w-full bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-900 transition-colors"
					>
						Accedi
					</button>
				</form>
			</div>
		</div>
	);
}

export default PasswordGate;
