import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { organization, invoice } from '@repo/drizzle';
import { eq } from 'drizzle-orm';

@Injectable()
export class WebhooksRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async updateOrganization(id: string, data: Partial<typeof organization.$inferInsert>) {
    await this.drizzle.db
      .update(organization)
      .set(data as any)
      .where(eq(organization.id, id));
  }

  async findOrgByStripeCustomer(stripeCustomerId: string) {
    const [org] = await this.drizzle.db
      .select()
      .from(organization)
      .where(eq(organization.stripeCustomerId, stripeCustomerId));
    return org;
  }

  async findInvoiceByStripeId(stripeInvoiceId: string) {
    const [inv] = await this.drizzle.db
      .select()
      .from(invoice)
      .where(eq(invoice.stripeInvoiceId, stripeInvoiceId))
      .limit(1);
    return inv;
  }

  async insertInvoice(data: typeof invoice.$inferInsert) {
    await this.drizzle.db.insert(invoice).values(data as any);
  }

  async updateInvoice(stripeInvoiceId: string, data: Partial<typeof invoice.$inferInsert>) {
    await this.drizzle.db
      .update(invoice)
      .set(data as any)
      .where(eq(invoice.stripeInvoiceId, stripeInvoiceId));
  }
}
