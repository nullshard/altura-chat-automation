import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Plan } from '@repo/drizzle';

export class UpgradePlanDto {
  @ApiProperty({ enum: Plan })
  @IsEnum(Plan)
  plan: Plan;

  @ApiProperty({ required: false, description: 'Stripe Payment Method ID' })
  @IsOptional()
  @IsString()
  paymentMethodId?: string;
}

export class DowngradePlanDto {
  @ApiProperty({ enum: Plan })
  @IsEnum(Plan)
  plan: Plan;
}
