import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { organization, agentExecution, invoice, paymentMethod } from '@repo/drizzle';
import { eq, and, desc, count, gte, lte } from 'drizzle-orm';

@Injectable()
export class BillingRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async findOrganization(id: string) {
    const [org] = await this.drizzle.db.select().from(organization).where(eq(organization.id, id));
    return org;
  }

  async findOrganizationById(id: string) {
    return this.findOrganization(id);
  }

  async updateOrganization(id: string, data: Partial<typeof organization.$inferInsert>) {
    const [updated] = await this.drizzle.db
      .update(organization)
      .set(data)
      .where(eq(organization.id, id))
      .returning();
    return updated;
  }

  async getMonthlyUsageCount(organizationId: string, startDate: Date, endDate: Date) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(
          eq(agentExecution.organizationId, organizationId),
          gte(agentExecution.createdAt, startDate),
          lte(agentExecution.createdAt, endDate)
        )
      );
    return row?.count ?? 0;
  }

  async getConcurrentExecutionsCount(organizationId: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentExecution)
      .where(
        and(eq(agentExecution.organizationId, organizationId), eq(agentExecution.status, 'RUNNING'))
      );
    return row?.count ?? 0;
  }

  async listInvoices(organizationId: string) {
    return this.drizzle.db
      .select()
      .from(invoice)
      .where(eq(invoice.organizationId, organizationId))
      .orderBy(desc(invoice.created));
  }

  async findInvoiceById(organizationId: string, id: string) {
    const [inv] = await this.drizzle.db
      .select()
      .from(invoice)
      .where(and(eq(invoice.id, id), eq(invoice.organizationId, organizationId)));
    return inv;
  }

  async listPaymentMethods(organizationId: string) {
    return this.drizzle.db
      .select()
      .from(paymentMethod)
      .where(eq(paymentMethod.organizationId, organizationId));
  }

  async addPaymentMethod(data: typeof paymentMethod.$inferInsert) {
    const [pm] = await this.drizzle.db.insert(paymentMethod).values(data).returning();
    return pm;
  }

  async setDefaultPaymentMethod(organizationId: string, paymentMethodId: string) {
    await this.drizzle.db
      .update(paymentMethod)
      .set({ isDefault: false } as Partial<typeof paymentMethod.$inferInsert>)
      .where(eq(paymentMethod.organizationId, organizationId));

    const [updated] = await this.drizzle.db
      .update(paymentMethod)
      .set({ isDefault: true } as Partial<typeof paymentMethod.$inferInsert>)
      .where(
        and(eq(paymentMethod.organizationId, organizationId), eq(paymentMethod.id, paymentMethodId))
      )
      .returning();

    return updated;
  }

  async removePaymentMethod(organizationId: string, paymentMethodId: string) {
    await this.drizzle.db
      .delete(paymentMethod)
      .where(
        and(eq(paymentMethod.organizationId, organizationId), eq(paymentMethod.id, paymentMethodId))
      );
  }

  async hasActiveSubscription(organizationId: string) {
    const [org] = await this.drizzle.db
      .select({ status: organization.subscriptionStatus })
      .from(organization)
      .where(eq(organization.id, organizationId));
    const activeStatuses = ['ACTIVE', 'TRIALING', 'PAST_DUE'];
    return org?.status && activeStatuses.includes(org.status);
  }
}
