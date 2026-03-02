'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.db = void 0;
const node_postgres_1 = require('drizzle-orm/node-postgres');
const pg_1 = require('pg');
const schema = require('./schema');
function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }
  const pool = new pg_1.Pool({ connectionString });
  return (0, node_postgres_1.drizzle)(pool, { schema });
}
const globalForDb = globalThis;
exports.db = globalForDb.db ?? createDb();
if (process.env.NODE_ENV !== 'production') {
  globalForDb.db = exports.db;
}
//# sourceMappingURL=db.js.map
