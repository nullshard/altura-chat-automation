import { Controller, Post, Req, Headers, RawBodyRequest } from '@nestjs/common';
import { ApiTags, ApiExcludeEndpoint } from '@nestjs/swagger';
import { StripeService } from '../billing/stripe.service';
import { WebhooksService } from './webhooks.service';

@ApiTags('Webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(
    private stripeService: StripeService,
    private webhooksService: WebhooksService
  ) {}

  @Post('stripe')
  @ApiExcludeEndpoint()
  async handleStripeWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string
  ): Promise<{ received: boolean }> {
    const event = this.stripeService.verifyWebhookSignature(req.rawBody as Buffer, signature);

    switch (event.type) {
      case 'customer.subscription.created':
        await this.webhooksService.handleSubscriptionCreated(event);
        break;
      case 'customer.subscription.updated':
        await this.webhooksService.handleSubscriptionUpdated(event);
        break;
      case 'customer.subscription.deleted':
        await this.webhooksService.handleSubscriptionDeleted(event);
        break;
      case 'payment_intent.succeeded':
        await this.webhooksService.handlePaymentSucceeded(event);
        break;
      case 'payment_intent.payment_failed':
        await this.webhooksService.handlePaymentFailed(event);
        break;
      case 'invoice.created':
        await this.webhooksService.handleInvoiceCreated(event);
        break;
      case 'invoice.paid':
        await this.webhooksService.handleInvoicePaid(event);
        break;
      case 'invoice.payment_failed':
        await this.webhooksService.handleInvoicePaymentFailed(event);
        break;
    }

    return { received: true };
  }
}
