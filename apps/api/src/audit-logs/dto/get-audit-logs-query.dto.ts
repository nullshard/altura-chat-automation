import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, IsUUID, IsNumber, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ActionType, ResourceType } from '@repo/drizzle';

export class GetAuditLogsQueryDto {
  @ApiProperty({ required: false, description: 'Filter by user ID' })
  @IsUUID('4')
  @IsOptional()
  userId?: string;

  @ApiProperty({ enum: ActionType, required: false, description: 'Filter by action type' })
  @IsEnum(ActionType)
  @IsOptional()
  action?: ActionType;

  @ApiProperty({ enum: ResourceType, required: false, description: 'Filter by resource type' })
  @IsEnum(ResourceType)
  @IsOptional()
  resourceType?: ResourceType;

  @ApiProperty({ required: false, description: 'Start date for filtering (ISO 8601)' })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ required: false, description: 'End date for filtering (ISO 8601)' })
  @IsDateString()
  @IsOptional()
  endDate?: string;

  @ApiProperty({ default: 1, required: false, description: 'Page number' })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  page?: number = 1;

  @ApiProperty({ default: 50, required: false, description: 'Items per page' })
  @IsNumber()
  @Min(1)
  @Max(100)
  @Type(() => Number)
  @IsOptional()
  limit?: number = 50;
}
