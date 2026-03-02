import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { user, session, agentExecution } from '@repo/drizzle';
import { eq, and, desc, count } from 'drizzle-orm';
import { UserActivityDto } from '../organization/dto/user-activity.dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(data: typeof user.$inferInsert) {
    const [created] = await this.drizzle.db.insert(user).values(data).returning();
    return created;
  }

  async findByEmail(email: string) {
    return this.drizzle.db.query.user.findFirst({
      where: eq(user.email, email),
    });
  }

  async findById(id: string) {
    return this.drizzle.db.query.user.findFirst({
      where: eq(user.id, id),
    });
  }

  async deactivateUser(userId: string) {
    await this.drizzle.db.delete(session).where(eq(session.userId, userId));
    const [updated] = await this.drizzle.db
      .update(user)
      .set({ isActive: false, deactivatedAt: new Date() } as Partial<typeof user.$inferInsert>)
      .where(eq(user.id, userId))
      .returning();
    return updated;
  }

  async activateUser(userId: string) {
    const [updated] = await this.drizzle.db
      .update(user)
      .set({ isActive: true, deactivatedAt: null } as Partial<typeof user.$inferInsert>)
      .where(eq(user.id, userId))
      .returning();
    return updated;
  }

  async getUserActivity(userId: string, organizationId: string): Promise<UserActivityDto> {
    const [executionCountResult] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(eq(agentExecution.userId, userId), eq(agentExecution.organizationId, organizationId))
      );

    const recentExecutions = await this.drizzle.db
      .select({
        id: agentExecution.id,
        agentType: agentExecution.agentType,
        status: agentExecution.status,
        createdAt: agentExecution.createdAt,
      })
      .from(agentExecution)
      .where(
        and(eq(agentExecution.userId, userId), eq(agentExecution.organizationId, organizationId))
      )
      .orderBy(desc(agentExecution.createdAt))
      .limit(10);

    const lastExecution = recentExecutions[0];

    return {
      executionCount: executionCountResult?.count ?? 0,
      lastActiveAt: lastExecution?.createdAt,
      recentExecutions: recentExecutions as any,
    };
  }
}
