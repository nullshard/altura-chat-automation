import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { sql } from 'drizzle-orm';

@Injectable()
export class SystemRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async checkDatabaseHealth(): Promise<boolean> {
    try {
      await this.drizzle.db.execute(sql`SELECT 1`);
      return true;
    } catch {
      return false;
    }
  }
}
