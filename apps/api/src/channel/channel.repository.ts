import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { channel } from '@repo/drizzle';
import { eq } from 'drizzle-orm';

@Injectable()
export class ChannelRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(data: typeof channel.$inferInsert) {
    const [created] = await this.drizzle.db.insert(channel).values(data).returning();
    return created;
  }

  async findAllByOrg(organizationId: string) {
    return this.drizzle.db.select().from(channel).where(eq(channel.organizationId, organizationId));
  }

  async findById(id: string) {
    const [ch] = await this.drizzle.db.select().from(channel).where(eq(channel.id, id));
    return ch;
  }

  async update(id: string, data: Partial<typeof channel.$inferInsert>) {
    const [updated] = await this.drizzle.db
      .update(channel)
      .set(data)
      .where(eq(channel.id, id))
      .returning();
    return updated;
  }

  async delete(id: string) {
    await this.drizzle.db.delete(channel).where(eq(channel.id, id));
  }
}
