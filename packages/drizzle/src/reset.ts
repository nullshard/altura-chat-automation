import { sql } from 'drizzle-orm';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from root .env
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
// Also try .env.local if available
dotenv.config({ path: path.resolve(__dirname, '../../../.env.local') });

async function reset() {
  // Import db dynamically after env is loaded
  const { db } = await import('./db');
  console.log('⏳ Resetting database...');

  // 1. Drop all tables
  const tableQuery = sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE';`;
  const tableResult = await db.execute(tableQuery);

  if (tableResult.rows.length > 0) {
    console.log(`Found ${tableResult.rows.length} tables. Dropping...`);
    for (const row of tableResult.rows) {
      const tableName = row.table_name;
      console.log(`Dropping table: ${tableName}`);
      await db.execute(sql.raw(`DROP TABLE IF EXISTS "public"."${tableName}" CASCADE;`));
    }
  } else {
    console.log('No tables found.');
  }

  // 2. Drop all custom types (enums)
  // 'e' stands for enum type in pg_type
  const typeQuery = sql`SELECT typname FROM pg_type WHERE typnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public') AND typtype = 'e';`;
  const typeResult = await db.execute(typeQuery);

  if (typeResult.rows.length > 0) {
    console.log(`Found ${typeResult.rows.length} custom types/enums. Dropping...`);
    for (const row of typeResult.rows) {
      const typeName = row.typname;
      console.log(`Dropping type: ${typeName}`);
      await db.execute(sql.raw(`DROP TYPE IF EXISTS "public"."${typeName}" CASCADE;`));
    }
  } else {
    console.log('No custom types found.');
  }

  console.log('✅ Database reset complete.');
  process.exit(0);
}

reset().catch((e) => {
  console.error(e);
  process.exit(1);
});
