import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { BillingRepository } from './billing.repository';
import { StripeService } from './stripe.service';
import { SubscriptionDto, PlanDto, UsageDto } from './dto/subscription.dto';
import { InvoiceDto } from './dto/invoice.dto';
import { PaymentMethodDto, AddPaymentMethodDto } from './dto/payment-method.dto';
import type { UpgradePlanDto, DowngradePlanDto } from './dto/plan-change.dto';
import { PLAN_LIMITS, PLAN_FEATURES } from './plans.constants';
import type { Plan } from '@repo/drizzle';
import { startOfMonth, endOfMonth } from 'date-fns';

@Injectable()
export class BillingService {
  constructor(
    private readonly billingRepo: BillingRepository,
    private stripeService: StripeService
  ) {}

  async upgradePlan(organizationId: string, _dto: UpgradePlanDto): Promise<SubscriptionDto> {
    return this.getSubscription(organizationId);
  }

  async downgradePlan(organizationId: string, _dto: DowngradePlanDto): Promise<SubscriptionDto> {
    return this.getSubscription(organizationId);
  }

  async cancelSubscription(organizationId: string): Promise<SubscriptionDto> {
    return this.getSubscription(organizationId);
  }

  async addPaymentMethod(
    _organizationId: string,
    _dto: AddPaymentMethodDto
  ): Promise<PaymentMethodDto> {
    throw new NotImplementedException('Payment method management not implemented');
  }

  async listPaymentMethods(_organizationId: string): Promise<PaymentMethodDto[]> {
    return [];
  }

  async updatePaymentMethod(_organizationId: string, _id: string): Promise<PaymentMethodDto> {
    throw new NotImplementedException('Payment method update not implemented');
  }

  async removePaymentMethod(_organizationId: string, _id: string): Promise<void> {
    // no-op
  }

  async getSubscription(organizationId: string): Promise<SubscriptionDto> {
    const org = await this.billingRepo.findOrganization(organizationId);
    if (!org) {
      throw new NotFoundException('Organization not found');
    }

    return {
      plan: org.plan,
      status: org.subscriptionStatus,
      currentPeriodStart: org.currentPeriodStart,
      currentPeriodEnd: org.currentPeriodEnd,
      cancelAtPeriodEnd: org.cancelAtPeriodEnd,
      trialEnd: org.trialEnd,
    };
  }

  getPlans(): PlanDto[] {
    return Object.entries(PLAN_LIMITS).map(([plan, limits]) => ({
      name: plan as Plan,
      displayName: plan.charAt(0) + plan.slice(1).toLowerCase(),
      price: limits.price,
      currency: 'usd',
      interval: 'month',
      features: PLAN_FEATURES[plan as Plan],
      limits: {
        executionsPerMonth: limits.executionsPerMonth,
        concurrentExecutions: limits.concurrentExecutions,
      },
    }));
  }

  async getCurrentUsage(organizationId: string): Promise<UsageDto> {
    const org = await this.billingRepo.findOrganization(organizationId);
    if (!org) {
      throw new NotFoundException('Organization not found');
    }

    const periodStart = org.currentPeriodStart || startOfMonth(new Date());
    const periodEnd = org.currentPeriodEnd || endOfMonth(new Date());

    const executionsUsed = await this.billingRepo.getMonthlyUsageCount(
      organizationId,
      periodStart,
      periodEnd
    );
    const concurrentExecutions =
      await this.billingRepo.getConcurrentExecutionsCount(organizationId);

    const limits = PLAN_LIMITS[org.plan];
    const executionsLimit = limits.executionsPerMonth === -1 ? 999999 : limits.executionsPerMonth;

    return {
      executionsUsed,
      executionsLimit,
      concurrentExecutions,
      concurrentLimit: limits.concurrentExecutions,
      usagePercentage: executionsLimit > 0 ? (executionsUsed / executionsLimit) * 100 : 0,
      billingPeriodStart: periodStart,
      billingPeriodEnd: periodEnd,
    };
  }

  async checkUsageLimit(organizationId: string): Promise<void> {
    const usage = await this.getCurrentUsage(organizationId);

    if (usage.executionsUsed >= usage.executionsLimit) {
      throw new HttpException(
        {
          code: 'USAGE_LIMIT_EXCEEDED',
          message: 'Monthly execution limit reached for your subscription plan.',
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    if (usage.concurrentExecutions >= usage.concurrentLimit) {
      throw new HttpException(
        {
          code: 'CONCURRENT_LIMIT_EXCEEDED',
          message:
            'Concurrent execution limit reached. Please wait for current executions to complete.',
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
  }

  async listInvoices(organizationId: string): Promise<InvoiceDto[]> {
    const invoices = await this.billingRepo.listInvoices(organizationId);
    return invoices.map((inv) => ({
      id: inv.id,
      number: inv.number,
      status: inv.status,
      amountDue: inv.amountDue,
      amountPaid: inv.amountPaid,
      currency: inv.currency,
      created: inv.created,
      dueDate: inv.dueDate,
      pdfUrl: inv.pdfUrl,
      hostedInvoiceUrl: inv.hostedInvoiceUrl,
    }));
  }

  async getInvoice(organizationId: string, invoiceId: string): Promise<InvoiceDto> {
    const inv = await this.billingRepo.findInvoiceById(organizationId, invoiceId);
    if (!inv) {
      throw new NotFoundException('Invoice not found');
    }

    return {
      id: inv.id,
      number: inv.number,
      status: inv.status,
      amountDue: inv.amountDue,
      amountPaid: inv.amountPaid,
      currency: inv.currency,
      created: inv.created,
      dueDate: inv.dueDate,
      pdfUrl: inv.pdfUrl,
      hostedInvoiceUrl: inv.hostedInvoiceUrl,
    };
  }

  async downloadInvoicePdf(organizationId: string, invoiceId: string): Promise<string> {
    const inv = await this.getInvoice(organizationId, invoiceId);
    if (!inv.pdfUrl) {
      throw new NotFoundException('PDF not available for this invoice');
    }
    return inv.pdfUrl;
  }
}
