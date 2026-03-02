import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private stripe: Stripe | null = null;
  private readonly logger = new Logger(StripeService.name);

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('STRIPE_SECRET_KEY');
    if (!apiKey) {
      this.logger.warn('STRIPE_SECRET_KEY is not configured. Stripe features will be disabled.');
      return;
    }
    this.stripe = new Stripe(apiKey, {
      apiVersion: '2024-12-18.acacia' as Stripe.LatestApiVersion,
    });
  }

  private ensureStripe(): Stripe {
    if (!this.stripe) {
      throw new Error(
        'Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.'
      );
    }
    return this.stripe;
  }

  // Customer Management
  async createCustomer(email: string, organizationId: string): Promise<Stripe.Customer> {
    return this.ensureStripe().customers.create({
      email,
      metadata: { organizationId },
    });
  }

  async getCustomer(customerId: string): Promise<Stripe.Customer> {
    return this.ensureStripe().customers.retrieve(customerId) as Promise<Stripe.Customer>;
  }

  // Subscription Management
  async createSubscription(customerId: string, priceId: string): Promise<Stripe.Subscription> {
    return this.ensureStripe().subscriptions.create({
      customer: customerId,
      items: [{ price: priceId }],
      payment_behavior: 'default_incomplete',
      payment_settings: { save_default_payment_method: 'on_subscription' },
      expand: ['latest_invoice.payment_intent'],
    });
  }

  async updateSubscription(subscriptionId: string, priceId: string): Promise<Stripe.Subscription> {
    const stripe = this.ensureStripe();
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    return stripe.subscriptions.update(subscriptionId, {
      items: [
        {
          id: subscription.items.data[0].id,
          price: priceId,
        },
      ],
      proration_behavior: 'create_prorations',
    });
  }

  async cancelSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    return this.ensureStripe().subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
  }

  async getSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    return this.ensureStripe().subscriptions.retrieve(subscriptionId);
  }

  // Payment Methods
  async attachPaymentMethod(
    customerId: string,
    paymentMethodId: string
  ): Promise<Stripe.PaymentMethod> {
    const stripe = this.ensureStripe();
    const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });

    // Set as default payment method
    await stripe.customers.update(customerId, {
      invoice_settings: { default_payment_method: paymentMethodId },
    });

    return paymentMethod;
  }

  async detachPaymentMethod(paymentMethodId: string): Promise<Stripe.PaymentMethod> {
    return this.ensureStripe().paymentMethods.detach(paymentMethodId);
  }

  async listPaymentMethods(customerId: string): Promise<Stripe.PaymentMethod[]> {
    const response = await this.ensureStripe().paymentMethods.list({
      customer: customerId,
      type: 'card',
    });
    return response.data;
  }

  async setDefaultPaymentMethod(
    customerId: string,
    paymentMethodId: string
  ): Promise<Stripe.Customer> {
    return this.ensureStripe().customers.update(customerId, {
      invoice_settings: { default_payment_method: paymentMethodId },
    }) as Promise<Stripe.Customer>;
  }

  // Invoices
  async listInvoices(customerId: string, limit = 10): Promise<Stripe.Invoice[]> {
    const response = await this.ensureStripe().invoices.list({
      customer: customerId,
      limit,
    });
    return response.data;
  }

  async getInvoice(invoiceId: string): Promise<Stripe.Invoice> {
    return this.ensureStripe().invoices.retrieve(invoiceId);
  }

  // Webhooks
  verifyWebhookSignature(payload: Buffer, signature: string): Stripe.Event {
    const webhookSecret = this.configService.get<string>('STRIPE_WEBHOOK_SECRET');
    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not configured');
    }
    return this.ensureStripe().webhooks.constructEvent(payload, signature, webhookSecret);
  }
}
