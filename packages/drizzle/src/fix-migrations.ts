import { sql } from 'drizzle-orm';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from root .env
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
// Also try .env.local if available
dotenv.config({ path: path.resolve(__dirname, '../../../.env.local') });

async function fixMigrations() {
  // Import db dynamically after env is loaded
  const { db } = await import('./db');
  console.log('🔍 Checking migrations table...');

  // Check if __drizzle_migrations table exists
  const checkTableQuery = sql`
    SELECT EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = '__drizzle_migrations'
    );
  `;
  const tableExists = await db.execute(checkTableQuery);
  const exists = (tableExists.rows[0] as any)?.exists;

  if (!exists) {
    console.log('❌ __drizzle_migrations table does not exist. Creating it...');
    // Create the migrations table (drizzle-kit format)
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "__drizzle_migrations" (
        id SERIAL PRIMARY KEY,
        hash text NOT NULL,
        created_at bigint
      );
    `);
    console.log('✅ Created __drizzle_migrations table');
  } else {
    console.log('✅ __drizzle_migrations table exists');
  }

  // Check what migrations are recorded
  const migrationsQuery = sql`SELECT hash FROM "__drizzle_migrations" ORDER BY id;`;
  const migrations = await db.execute(migrationsQuery);
  const recordedHashes = migrations.rows.map((r: any) => r.hash);
  console.log(`📋 Recorded migrations: ${recordedHashes.length}`);
  recordedHashes.forEach((hash: string) => console.log(`   - ${hash}`));

  // Check if ActionType enum exists (from migration 0000)
  const enumCheckQuery = sql`
    SELECT EXISTS (
      SELECT FROM pg_type 
      WHERE typname = 'ActionType' 
      AND typnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
    );
  `;
  const enumExists = await db.execute(enumCheckQuery);
  const actionTypeExists = (enumExists.rows[0] as any)?.exists;

  console.log(`\n🔍 ActionType enum exists: ${actionTypeExists}`);

  // Expected migration hashes (you may need to adjust these based on your actual migrations)
  const expectedMigrations = [
    { hash: '0000_dark_darkhawk', name: 'Initial schema with enums' },
    { hash: '0001_rare_mauler', name: 'Drop password column' },
    { hash: '0002_first_power_man', name: 'Update User table' },
  ];

  // If enums exist but migration 0000 isn't recorded, we need to mark it as applied
  if (actionTypeExists && !recordedHashes.includes('0000_dark_darkhawk')) {
    console.log('\n⚠️  Enums exist but migration 0000 is not recorded.');
    console.log('   This suggests migrations were partially applied.');
    console.log('\n📝 Options:');
    console.log('   1. Mark existing migrations as applied (if schema matches)');
    console.log('   2. Reset database and re-run all migrations');
    console.log('\n💡 To mark migrations as applied, run:');
    console.log('   INSERT INTO "__drizzle_migrations" (hash, created_at) VALUES');
    expectedMigrations.forEach((m, i) => {
      const timestamp = Date.now() - (expectedMigrations.length - i) * 1000;
      console.log(`   ${i === 0 ? '   ' : '   ,'}('${m.hash}', ${timestamp})`);
    });
    console.log('   ;');
    console.log('\n   Or reset the database with: pnpm --filter @repo/drizzle db:reset');
  } else if (!actionTypeExists && recordedHashes.length > 0) {
    console.log("\n⚠️  Migrations are recorded but enums don't exist.");
    console.log('   The database may have been reset. Re-run migrations.');
  } else if (actionTypeExists && recordedHashes.includes('0000_dark_darkhawk')) {
    console.log('\n✅ Migrations appear to be in sync.');
    console.log("   If you're still getting errors, try:");
    console.log('   pnpm --filter @repo/drizzle db:push');
  }

  process.exit(0);
}

fixMigrations().catch((e) => {
  console.error('❌ Error:', e);
  process.exit(1);
});
