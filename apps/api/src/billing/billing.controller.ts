import { Controller, Get, Post, Patch, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { BillingService } from './billing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';
import { SubscriptionDto, PlanDto, UsageDto } from './dto/subscription.dto';
import { UpgradePlanDto, DowngradePlanDto } from './dto/plan-change.dto';
import { AddPaymentMethodDto, PaymentMethodDto } from './dto/payment-method.dto';
import { InvoiceDto } from './dto/invoice.dto';

@ApiTags('Billing')
@ApiBearerAuth('access_token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('billing')
export class BillingController {
  constructor(private billingService: BillingService) {}

  @Get('subscription')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Get current subscription (Admin only)' })
  @ApiResponse({ status: 200, type: SubscriptionDto })
  async getSubscription(@Req() req: Request): Promise<SubscriptionDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.getSubscription(organizationId);
  }

  @Get('plans')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'List available plans (Admin only)' })
  @ApiResponse({ status: 200, type: [PlanDto] })
  getPlans(): PlanDto[] {
    return this.billingService.getPlans();
  }

  @Post('subscription/upgrade')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Upgrade subscription plan (Admin only)' })
  @ApiResponse({ status: 200, type: SubscriptionDto })
  async upgradePlan(@Req() req: Request, @Body() dto: UpgradePlanDto): Promise<SubscriptionDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.upgradePlan(organizationId, dto);
  }

  @Post('subscription/downgrade')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Downgrade subscription plan (Admin only)' })
  @ApiResponse({ status: 200, type: SubscriptionDto })
  async downgradePlan(
    @Req() req: Request,
    @Body() dto: DowngradePlanDto
  ): Promise<SubscriptionDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.downgradePlan(organizationId, dto);
  }

  @Post('subscription/cancel')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Cancel subscription (Admin only)' })
  @ApiResponse({ status: 200, type: SubscriptionDto })
  async cancelSubscription(@Req() req: Request): Promise<SubscriptionDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.cancelSubscription(organizationId);
  }

  @Get('usage')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get current usage and limits' })
  @ApiResponse({ status: 200, type: UsageDto })
  async getUsage(@Req() req: Request): Promise<UsageDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.getCurrentUsage(organizationId);
  }

  @Post('payment-methods')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Add payment method (Admin only)' })
  @ApiResponse({ status: 201, type: PaymentMethodDto })
  async addPaymentMethod(
    @Req() req: Request,
    @Body() dto: AddPaymentMethodDto
  ): Promise<PaymentMethodDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.addPaymentMethod(organizationId, dto);
  }

  @Get('payment-methods')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'List payment methods (Admin only)' })
  @ApiResponse({ status: 200, type: [PaymentMethodDto] })
  async listPaymentMethods(@Req() req: Request): Promise<PaymentMethodDto[]> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.listPaymentMethods(organizationId);
  }

  @Patch('payment-methods/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Set default payment method (Admin only)' })
  @ApiParam({ name: 'id', description: 'Payment Method ID' })
  @ApiResponse({ status: 200, type: PaymentMethodDto })
  async updatePaymentMethod(
    @Req() req: Request,
    @Param('id') id: string
  ): Promise<PaymentMethodDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.updatePaymentMethod(organizationId, id);
  }

  @Delete('payment-methods/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Remove payment method (Admin only)' })
  @ApiParam({ name: 'id', description: 'Payment Method ID' })
  @ApiResponse({ status: 204 })
  async removePaymentMethod(@Req() req: Request, @Param('id') id: string): Promise<void> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.removePaymentMethod(organizationId, id);
  }

  @Get('invoices')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'List invoices (Admin only)' })
  @ApiResponse({ status: 200, type: [InvoiceDto] })
  async listInvoices(@Req() req: Request): Promise<InvoiceDto[]> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.listInvoices(organizationId);
  }

  @Get('invoices/:id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Get invoice details (Admin only)' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, type: InvoiceDto })
  async getInvoice(@Req() req: Request, @Param('id') id: string): Promise<InvoiceDto> {
    const organizationId = req['user'].activeOrganizationId;
    return this.billingService.getInvoice(organizationId, id);
  }

  @Get('invoices/:id/pdf')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Download invoice PDF (Admin only)' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, schema: { type: 'string' } })
  async downloadInvoicePdf(@Req() req: Request, @Param('id') id: string): Promise<{ url: string }> {
    const organizationId = req['user'].activeOrganizationId;
    const url = await this.billingService.downloadInvoicePdf(organizationId, id);
    return { url };
  }
}
