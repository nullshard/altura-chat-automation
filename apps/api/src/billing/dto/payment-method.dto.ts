import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class AddPaymentMethodDto {
  @ApiProperty({ description: 'Stripe Payment Method ID' })
  @IsString()
  paymentMethodId: string;

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  setAsDefault?: boolean;
}

export class PaymentMethodDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  last4: string;

  @ApiProperty()
  brand: string;

  @ApiProperty()
  expMonth: number;

  @ApiProperty()
  expYear: number;

  @ApiProperty()
  isDefault: boolean;
}
