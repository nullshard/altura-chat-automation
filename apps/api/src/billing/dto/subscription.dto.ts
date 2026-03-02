import { ApiProperty } from '@nestjs/swagger';
import { Plan, SubscriptionStatus } from '@repo/drizzle';

export class SubscriptionDto {
  @ApiProperty({ enum: Plan })
  plan: Plan;

  @ApiProperty({ enum: SubscriptionStatus })
  status: SubscriptionStatus;

  @ApiProperty({ required: false })
  currentPeriodStart?: Date;

  @ApiProperty({ required: false })
  currentPeriodEnd?: Date;

  @ApiProperty()
  cancelAtPeriodEnd: boolean;

  @ApiProperty({ required: false })
  trialEnd?: Date;
}

export class PlanLimitsDto {
  @ApiProperty()
  executionsPerMonth: number;

  @ApiProperty()
  concurrentExecutions: number;
}

export class PlanDto {
  @ApiProperty({ enum: Plan })
  name: Plan;

  @ApiProperty()
  displayName: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  interval: string;

  @ApiProperty({ type: [String] })
  features: string[];

  @ApiProperty({ type: PlanLimitsDto })
  limits: PlanLimitsDto;
}

export class UsageDto {
  @ApiProperty()
  executionsUsed: number;

  @ApiProperty()
  executionsLimit: number;

  @ApiProperty()
  concurrentExecutions: number;

  @ApiProperty()
  concurrentLimit: number;

  @ApiProperty()
  usagePercentage: number;

  @ApiProperty()
  billingPeriodStart: Date;

  @ApiProperty()
  billingPeriodEnd: Date;
}
