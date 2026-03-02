import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { BillingService } from '../billing.service';

@Injectable()
export class UsageLimitGuard implements CanActivate {
  constructor(private billingService: BillingService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const organizationId = request.user?.activeOrganizationId;

    if (!organizationId) {
      throw new UnauthorizedException('Organization not found');
    }

    await this.billingService.checkUsageLimit(organizationId);
    return true;
  }
}
