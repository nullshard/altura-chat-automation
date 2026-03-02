import { Pool } from 'pg';
import * as schema from './schema';
declare function createDb(): import('node_modules/drizzle-orm/node-postgres').NodePgDatabase<
  typeof schema
> & {
  $client: Pool;
};
export type Db = ReturnType<typeof createDb>;
export declare const db: Db;
export {};
