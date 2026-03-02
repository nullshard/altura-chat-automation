import { ApiProperty } from '@nestjs/swagger';
import { InvoiceStatus } from '@repo/drizzle';

export class InvoiceDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ required: false })
  number?: string;

  @ApiProperty({ enum: InvoiceStatus })
  status: InvoiceStatus;

  @ApiProperty()
  amountDue: number;

  @ApiProperty()
  amountPaid: number;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  created: Date;

  @ApiProperty({ required: false })
  dueDate?: Date;

  @ApiProperty({ required: false })
  pdfUrl?: string;

  @ApiProperty({ required: false })
  hostedInvoiceUrl?: string;
}
