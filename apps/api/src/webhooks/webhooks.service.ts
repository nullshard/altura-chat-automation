import { Injectable } from '@nestjs/common';
import type { SubscriptionStatus, InvoiceStatus } from '@repo/drizzle';
import Stripe from 'stripe';
import { WebhooksRepository } from './webhooks.repository';

@Injectable()
export class WebhooksService {
  constructor(private readonly webhooksRepo: WebhooksRepository) {}

  async handleSubscriptionCreated(event: Stripe.Event): Promise<void> {
    const subscription = event.data.object as Stripe.Subscription;
    const organizationId = subscription.metadata.organizationId;

    if (!organizationId) return;

    const sub = subscription as any;
    await this.webhooksRepo.updateOrganization(organizationId, {
      stripeSubscriptionId: subscription.id,
      subscriptionStatus: this.mapStripeStatus(subscription.status),
      currentPeriodStart: new Date(sub.current_period_start * 1000),
      currentPeriodEnd: new Date(sub.current_period_end * 1000),
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      trialEnd: sub.trial_end ? new Date(sub.trial_end * 1000) : null,
    } as any);
  }

  async handleSubscriptionUpdated(event: Stripe.Event): Promise<void> {
    const subscription = event.data.object as Stripe.Subscription;
    const organizationId = subscription.metadata.organizationId;

    if (!organizationId) return;

    const sub = subscription as any;
    await this.webhooksRepo.updateOrganization(organizationId, {
      subscriptionStatus: this.mapStripeStatus(subscription.status),
      currentPeriodStart: new Date(sub.current_period_start * 1000),
      currentPeriodEnd: new Date(sub.current_period_end * 1000),
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      trialEnd: sub.trial_end ? new Date(sub.trial_end * 1000) : null,
    } as any);
  }

  async handleSubscriptionDeleted(event: Stripe.Event): Promise<void> {
    const subscription = event.data.object as Stripe.Subscription;
    const organizationId = subscription.metadata.organizationId;

    if (!organizationId) return;

    await this.webhooksRepo.updateOrganization(organizationId, {
      subscriptionStatus: 'CANCELED',
      plan: 'FREE',
    } as any);
  }

  async handlePaymentSucceeded(event: Stripe.Event): Promise<void> {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    console.log('Payment succeeded:', paymentIntent.id);
  }

  async handlePaymentFailed(event: Stripe.Event): Promise<void> {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    console.log('Payment failed:', paymentIntent.id);
  }

  async handleInvoiceCreated(event: Stripe.Event): Promise<void> {
    const invoiceData = event.data.object as Stripe.Invoice;
    const customerId =
      typeof invoiceData.customer === 'string' ? invoiceData.customer : invoiceData.customer?.id;

    if (!customerId) return;

    const org = await this.webhooksRepo.findOrgByStripeCustomer(customerId);
    if (!org) return;

    const existing = await this.webhooksRepo.findInvoiceByStripeId(invoiceData.id);

    if (existing) {
      await this.webhooksRepo.updateInvoice(invoiceData.id, {
        status: this.mapInvoiceStatus(invoiceData.status),
        amountPaid: invoiceData.amount_paid,
        pdfUrl: invoiceData.invoice_pdf || null,
      } as any);
    } else {
      await this.webhooksRepo.insertInvoice({
        organizationId: org.id,
        stripeInvoiceId: invoiceData.id,
        number: invoiceData.number ?? null,
        status: this.mapInvoiceStatus(invoiceData.status),
        amountDue: invoiceData.amount_due,
        amountPaid: invoiceData.amount_paid,
        currency: invoiceData.currency ?? 'usd',
        created: new Date((invoiceData.created ?? 0) * 1000),
        dueDate: invoiceData.due_date ? new Date(invoiceData.due_date * 1000) : null,
        pdfUrl: invoiceData.invoice_pdf || null,
        hostedInvoiceUrl: invoiceData.hosted_invoice_url || null,
      } as any);
    }
  }

  async handleInvoicePaid(event: Stripe.Event): Promise<void> {
    const invoiceData = event.data.object as Stripe.Invoice;

    await this.webhooksRepo.updateInvoice(invoiceData.id, {
      status: 'PAID',
      amountPaid: invoiceData.amount_paid,
      pdfUrl: invoiceData.invoice_pdf || null,
    } as any);
  }

  async handleInvoicePaymentFailed(event: Stripe.Event): Promise<void> {
    const invoiceData = event.data.object as Stripe.Invoice;
    console.log('Invoice payment failed:', invoiceData.id);
  }

  private mapStripeStatus(status: string | null): SubscriptionStatus {
    const statusMap: Record<string, SubscriptionStatus> = {
      active: 'ACTIVE',
      trialing: 'TRIALING',
      past_due: 'PAST_DUE',
      canceled: 'CANCELED',
      incomplete: 'INCOMPLETE',
      incomplete_expired: 'INCOMPLETE_EXPIRED',
    };
    return statusMap[status ?? ''] ?? 'INACTIVE';
  }

  private mapInvoiceStatus(status: string | null): InvoiceStatus {
    const statusMap: Record<string, InvoiceStatus> = {
      draft: 'DRAFT',
      open: 'OPEN',
      paid: 'PAID',
      void: 'VOID',
      uncollectible: 'UNCOLLECTIBLE',
    };
    return statusMap[status ?? ''] ?? 'DRAFT';
  }
}
