# Book Summary Cache - Guida Implementazione

## 🎯 Panoramica

Sistema di cache intelligente per riassunti di libri generati dall'AI, utilizzando Supabase come database. Il sistema cerca prima nei riassunti esistenti e genera nuovi contenuti solo se necessario.

## 🚀 Setup Iniziale

### 1. Configurazione Supabase

1. Crea un nuovo progetto su [Supabase](https://supabase.com)
2. Vai in **SQL Editor** e esegui lo script per creare la tabella:

```sql
-- Crea la tabella book_summaries
-- (Vedi artifact "supabase_schema" per il SQL completo)
```

3. Configura le policy RLS secondo le tue necessità

### 2. Variabili d'Ambiente

Aggiungi al tuo `.env.local`:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI Configuration (già esistente)
OPENAI_API_KEY=your-openai-key
OPENAI_MODEL=gpt-4o
```

### 3. Installazione Dipendenze

```bash
npm install @supabase/supabase-js
npm install --save-dev tsx  # Per script TypeScript
```

### 4. Verifica Setup

Esegui lo script di verifica:

```bash
npx tsx scripts/setup-database.ts
```

## 📁 Struttura File

```
├── lib/
│   ├── supabase.ts                 # Client Supabase
│   └── bookSummaryService.ts       # Service per cache
├── hooks/
│   └── useBookSummary.ts          # Hook personalizzato
├── components/
│   ├── BookModal.tsx              # Modale aggiornata
│   └── CacheStats.tsx             # Statistiche cache
├── app/api/book-summary/
│   ├── route.ts                   # API principale
│   └── stats/route.ts             # API statistiche
├── types/
│   └── database.types.ts          # Tipi TypeScript
└── scripts/
    └── setup-database.ts          # Script setup
```

## 🔧 Funzionalità

### Cache Intelligente

1. **Ricerca esistente**: Prima cerca per `title + author`
2. **Fallback query**: Se non trova, cerca per `search_query`
3. **Generazione AI**: Solo se non esiste, genera nuovo riassunto
4. **Salvataggio automatico**: Salva i nuovi riassunti per il futuro

### Indicatori Visivi

- 🗄️ **Badge Cache**: Indica se il riassunto viene dalla cache
- ✨ **Badge Nuovo**: Indica riassunti appena generati
- 📊 **Statistiche**: Componente per monitorare la cache

### API Response

```json
{
  "summary": "Il riassunto del libro...",
  "cached": true,
  "message": "Summary retrieved from cache"
}
```

## 🎨 Utilizzo Componenti

### BookModal con Cache

```tsx
import { BookModal } from '@/components/BookModal';

// Il componente gestisce automaticamente la cache
<BookModal book={selectedBook} isOpen={isOpen} onClose={handleClose} />
```

### Hook Personalizzato

```tsx
import { useBookSummary } from '@/hooks/useBookSummary';

function MyComponent() {
  const { summary, isLoading, error, isCached, generateSummary, resetSummary } = useBookSummary();
  
  return (
    // La tua UI
  );
}
```

### Statistiche Cache

```tsx
import { CacheStats } from '@/components/CacheStats';

// Aggiungi nel tuo dashboard
<CacheStats />
```

## 🔍 Monitoraggio

### Performance

- **Cache Hit Rate**: Percentuale di riassunti serviti dalla cache
- **Tempo Risposta**: Cache ~100ms vs AI ~10-30s
- **Costi**: Riduzione significativa delle chiamate OpenAI

### Logs

Il sistema logga automaticamente:
- Cache hits/misses
- Errori di database
- Performance delle query
- Salvataggi riusciti

### Dashboard Supabase

Monitora direttamente da Supabase:
- Query performance
- Utilizzo storage
- Traffico API

## 🚀 Deployment

### Vercel

Il setup funziona automaticamente con Vercel:

1. Aggiungi le variabili d'ambiente nel dashboard Vercel
2. Deploy normalmente
3. Verifica i logs per confermare il funzionamento

### Altre Piattaforme

Il sistema è platform-agnostic grazie a Supabase:
- Railway
- Netlify Functions
- AWS Lambda
- Google Cloud Functions

## 🔧 Manutenzione

### Pulizia Cache

```sql
-- Rimuovi riassunti vecchi (opzionale)
DELETE FROM book_summaries 
WHERE created_at < NOW() - INTERVAL '6 months';
```

### Backup

Supabase fornisce backup automatici, ma puoi esportare:

```sql
-- Export completo
SELECT * FROM book_summaries;
```

### Migrazione

Per spostare i dati:

```typescript
// Script migrazione (se necessario)
import { supabaseOld, supabaseNew } from './lib/supabase';

async function migrateSummaries() {
  const { data } = await supabaseOld.from('book_summaries').select('*');
  await supabaseNew.from('book_summaries').upsert(data);
}
```

## 🛡️ Sicurezza

### Row Level Security

Il setup include policy RLS configurabili:

```sql
-- Policy personalizzabile
CREATE POLICY "Custom access policy" ON book_summaries
  FOR ALL USING (
    -- Le tue condizioni di accesso
  );
```

### API Rate Limiting

Considera l'aggiunta di rate limiting:

```typescript
// Middleware per rate limiting
import rateLimit from 'express-rate-limit';
```

## 🎯 Prossimi Passi

1. **✅ Implementa** il sistema di base
2. **🧪 Testa** con alcuni libri
3. **📊 Monitora** le performance
4. **🚀 Deploy** in produzione
5. **📈 Ottimizza** in base ai dati

## 🆘 Troubleshooting

### Errori Comuni

| Errore | Causa | Soluzione |
|--------|-------|-----------|
| `Connection failed` | Variabili d'ambiente | Verifica `.env.local` |
| `Table not found` | Schema non creato | Esegui SQL setup |
| `Permission denied` | Policy RLS | Controlla permessi |
| `API timeout` | Rete/Supabase | Retry automatico |

### Debug

Abilita logging dettagliato:

```typescript
// Aggiungi nei tuoi service
console.log('🔍 Debug info:', { title, author, cached: !!existingSummary });
```

## 📞 Supporto

- **Supabase Docs**: https://supabase.com/docs
- **OpenAI API**: https://platform.openai.com/docs
- **Next.js**: https://nextjs.org/docs

---

**Nota**: Questo sistema è progettato per essere scalabile e flessibile. Puoi facilmente estenderlo per supportare altre funzionalità come rating, categorizzazione, o ricerche avanzate.