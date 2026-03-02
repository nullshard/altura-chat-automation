import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { dataSource, oAuthState } from '@repo/drizzle';
import { eq } from 'drizzle-orm';

@Injectable()
export class DatasourceRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(data: typeof dataSource.$inferInsert) {
    const [created] = await this.drizzle.db.insert(dataSource).values(data).returning();
    return created;
  }

  async findAllByOrg(organizationId: string) {
    return this.drizzle.db
      .select()
      .from(dataSource)
      .where(eq(dataSource.organizationId, organizationId));
  }

  async findById(id: string) {
    const [ds] = await this.drizzle.db.select().from(dataSource).where(eq(dataSource.id, id));
    return ds;
  }

  async update(id: string, data: Partial<typeof dataSource.$inferInsert>) {
    const [updated] = await this.drizzle.db
      .update(dataSource)
      .set(data)
      .where(eq(dataSource.id, id))
      .returning();
    return updated;
  }

  async delete(id: string) {
    await this.drizzle.db.delete(dataSource).where(eq(dataSource.id, id));
  }

  // OAuth State helpers
  async createOAuthState(data: typeof oAuthState.$inferInsert) {
    await this.drizzle.db.insert(oAuthState).values(data);
  }

  async findOAuthState(state: string) {
    const [record] = await this.drizzle.db
      .select()
      .from(oAuthState)
      .where(eq(oAuthState.state, state));
    return record;
  }

  async deleteOAuthState(state: string) {
    await this.drizzle.db.delete(oAuthState).where(eq(oAuthState.state, state));
  }
}
