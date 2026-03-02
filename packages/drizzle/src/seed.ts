import { db } from './db';

async function main() {
  console.log('Seeding database...');
  // Add your seed data here
  // Example: await db.insert(users).values({ ... });
  console.log('Seeding completed.');
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
