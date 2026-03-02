import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { organization, organizationMember, user, agentExecution, Role } from '@repo/drizzle';
import { eq, and, desc, count } from 'drizzle-orm';

@Injectable()
export class OrganizationRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async createOrganization(name: string) {
    const [org] = await this.drizzle.db.insert(organization).values({ name }).returning();
    return org;
  }

  async findOrganizationById(id: string) {
    return this.drizzle.db.query.organization.findFirst({
      where: eq(organization.id, id),
    });
  }

  async findOrganizationWithMembers(id: string) {
    return this.drizzle.db.query.organization.findFirst({
      where: eq(organization.id, id),
      with: { members: true },
    });
  }

  async addMember(data: typeof organizationMember.$inferInsert) {
    const [member] = await this.drizzle.db.insert(organizationMember).values(data).returning();
    return member;
  }

  async findMember(organizationId: string, userId: string) {
    return this.drizzle.db.query.organizationMember.findFirst({
      where: and(
        eq(organizationMember.userId, userId),
        eq(organizationMember.organizationId, organizationId)
      ),
    });
  }

  async findMembersByUserId(userId: string) {
    const rows = await this.drizzle.db
      .select({
        userId: organizationMember.userId,
        organizationId: organizationMember.organizationId,
        role: organizationMember.role,
        assignedAt: organizationMember.assignedAt,
        organization: organization,
      })
      .from(organizationMember)
      .innerJoin(organization, eq(organizationMember.organizationId, organization.id))
      .where(eq(organizationMember.userId, userId));
    return rows.map((r) => ({
      userId: r.userId,
      organizationId: r.organizationId,
      role: r.role,
      assignedAt: r.assignedAt,
      organization: r.organization,
    }));
  }

  async findMembersByOrgId(organizationId: string) {
    const rows = await this.drizzle.db
      .select({
        userId: organizationMember.userId,
        organizationId: organizationMember.organizationId,
        role: organizationMember.role,
        assignedAt: organizationMember.assignedAt,
        user: user,
      })
      .from(organizationMember)
      .innerJoin(user, eq(organizationMember.userId, user.id))
      .where(eq(organizationMember.organizationId, organizationId));
    return rows.map((r) => ({
      userId: r.userId,
      organizationId: r.organizationId,
      role: r.role,
      assignedAt: r.assignedAt,
      user: r.user,
    }));
  }

  async updateMemberRole(organizationId: string, userId: string, role: Role) {
    const [updated] = await this.drizzle.db
      .update(organizationMember)
      .set({ role } as Partial<typeof organizationMember.$inferInsert>)
      .where(
        and(
          eq(organizationMember.userId, userId),
          eq(organizationMember.organizationId, organizationId)
        )
      )
      .returning();
    return updated;
  }

  async removeMember(organizationId: string, userId: string): Promise<any> {
    return this.drizzle.db
      .delete(organizationMember)
      .where(
        and(
          eq(organizationMember.userId, userId),
          eq(organizationMember.organizationId, organizationId)
        )
      );
  }

  async countAdmins(organizationId: string) {
    const [result] = await this.drizzle.db
      .select({ count: count() })
      .from(organizationMember)
      .where(
        and(
          eq(organizationMember.organizationId, organizationId),
          eq(organizationMember.role, 'ADMIN')
        )
      );
    return result?.count ?? 0;
  }

  async findUserByEmail(email: string) {
    const [u] = await this.drizzle.db.select().from(user).where(eq(user.email, email));
    return u;
  }

  async getUserExecutionCount(userId: string, organizationId: string) {
    const [result] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(eq(agentExecution.userId, userId), eq(agentExecution.organizationId, organizationId))
      );
    return result?.count ?? 0;
  }

  async getLastExecution(userId: string, organizationId: string) {
    const [lastEx] = await this.drizzle.db
      .select({ createdAt: agentExecution.createdAt })
      .from(agentExecution)
      .where(
        and(eq(agentExecution.userId, userId), eq(agentExecution.organizationId, organizationId))
      )
      .orderBy(desc(agentExecution.createdAt))
      .limit(1);
    return lastEx;
  }
}
