import type { Config } from 'drizzle-kit';

export default {
  schema: './lib/db/schema.ts',
  out: './drizzle',
  driver: 'pg',
  dbCredentials: {
    connectionString: 'postgresql://postgres:5J%3FbwGfWAxn%2B%25id@db.zibvelhpkohtmoezgvwe.supabase.co:5432/postgres',
  },
} satisfies Config;