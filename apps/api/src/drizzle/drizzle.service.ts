import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { db, type Db } from '@repo/drizzle';

@Injectable()
export class DrizzleService implements OnModuleDestroy {
  /** Shared Drizzle instance from @repo/drizzle (no constructor injection to avoid Nest DI resolving Db). */
  readonly db: Db = db;

  async onModuleDestroy() {
    // Pool is managed by pg; optional: close if you create pool in this package
  }
}
