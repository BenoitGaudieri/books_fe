// lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

// Client per operazioni server-side (con service role)
export const supabaseAdmin = createClient(
	process.env.SUPABASE_URL!,
	process.env.SUPABASE_SERVICE_ROLE_KEY!,
	{
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	}
);

// Client per operazioni client-side (se necessario in futuro)
export const supabase = createClient(
	process.env.SUPABASE_URL!,
	process.env.SUPABASE_ANON_KEY!
);

// Tipi per il database
export interface BookSummaryRecord {
	id: string;
	title: string;
	author: string;
	search_query: string;
	summary: string;
	created_at: string;
	updated_at: string;
}

export interface BookSummaryInsert {
	title: string;
	author: string;
	search_query: string;
	summary: string;
}
