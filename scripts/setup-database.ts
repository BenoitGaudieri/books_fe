// scripts/setup-database.ts
// Script per verificare e configurare il database
// Esegui con: npx tsx scripts/setup-database.ts

// IMPORTANTE: Carica dotenv PRIMA di tutto
import { config } from "dotenv";
import { join } from "path";

// Carica .env.local dalla root del progetto
config({ path: join(process.cwd(), ".env.local") });

// Debug: verifica che le variabili siano caricate
console.log("🔍 Environment check:");
console.log(
	"SUPABASE_URL:",
	process.env.SUPABASE_URL ? "✅ Found" : "❌ Missing"
);
console.log(
	"SUPABASE_SERVICE_ROLE_KEY:",
	process.env.SUPABASE_SERVICE_ROLE_KEY ? "✅ Found" : "❌ Missing"
);

// Solo DOPO aver caricato le env variables, importa supabase
import { createClient } from "@supabase/supabase-js";

// Crea il client direttamente qui per assicurarsi che le env siano caricate
const supabaseAdmin = createClient(
	process.env.SUPABASE_URL!,
	process.env.SUPABASE_SERVICE_ROLE_KEY!,
	{
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	}
);

async function setupDatabase() {
	console.log("🚀 Starting database setup...");

	try {
		// 1. Verifica connessione
		console.log("1. Testing database connection...");
		const { data: testData, error: testError } = await supabaseAdmin
			.from("book_summaries")
			.select("count", { count: "exact", head: true });

		if (testError) {
			console.error("❌ Connection test failed:", testError);
			console.log("\n📋 Setup checklist:");
			console.log("   - Verify SUPABASE_URL in .env.local");
			console.log("   - Verify SUPABASE_SERVICE_ROLE_KEY in .env.local");
			console.log(
				"   - Check if book_summaries table exists in Supabase"
			);
			return;
		}

		console.log("✅ Database connection successful");

		// 2. Verifica struttura tabella
		console.log("2. Checking table structure...");
		const { data: tableInfo, error: tableError } = await supabaseAdmin
			.from("book_summaries")
			.select("*")
			.limit(1);

		if (tableError) {
			console.error("❌ Table structure check failed:", tableError);
			return;
		}

		console.log("✅ Table structure verified");

		// 3. Statistiche attuali
		console.log("3. Current statistics...");
		const { count } = await supabaseAdmin
			.from("book_summaries")
			.select("*", { count: "exact", head: true });

		console.log(`📊 Current summaries in database: ${count || 0}`);

		// 4. Test inserimento (opzionale)
		console.log("4. Testing insert capability...");
		const testSummary = {
			title: "Test Book Setup",
			author: "Test Author",
			search_query: "test setup query",
			summary: "This is a test summary created during setup.",
		};

		const { data: insertData, error: insertError } = await supabaseAdmin
			.from("book_summaries")
			.upsert([testSummary])
			.select()
			.single();

		if (insertError) {
			console.error("❌ Insert test failed:", insertError);
			return;
		}

		console.log("✅ Insert test successful");

		// 5. Pulizia test
		if (insertData) {
			await supabaseAdmin
				.from("book_summaries")
				.delete()
				.eq("id", insertData.id);
			console.log("🧹 Test data cleaned up");
		}

		console.log("\n🎉 Database setup completed successfully!");
		console.log("\n📋 Next steps:");
		console.log("   - Your database is ready to use");
		console.log("   - Test the book summary feature in your app");
		console.log("   - Monitor the cache stats dashboard");
	} catch (error) {
		console.error("💥 Setup failed with error:", error);
		console.log("\n🔧 Troubleshooting:");
		console.log("   - Check your environment variables");
		console.log("   - Verify Supabase project is accessible");
		console.log("   - Ensure service role key has proper permissions");
	}
}

// Esegui il setup
if (require.main === module) {
	setupDatabase();
}

export { setupDatabase };
