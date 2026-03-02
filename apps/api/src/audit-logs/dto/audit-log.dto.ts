import { ApiProperty } from '@nestjs/swagger';
import { ActionType, ResourceType } from '@repo/drizzle';

export class AuditLogDto {
  @ApiProperty({ description: 'Audit log ID' })
  id: string;

  @ApiProperty({ description: 'User ID who performed the action' })
  userId: string;

  @ApiProperty({ description: 'User name or email' })
  userName: string;

  @ApiProperty({ enum: ActionType, description: 'Action type' })
  action: ActionType;

  @ApiProperty({ enum: ResourceType, description: 'Resource type' })
  resourceType: ResourceType;

  @ApiProperty({ description: 'Resource ID', nullable: true })
  resourceId?: string;

  @ApiProperty({ description: 'Timestamp of the action' })
  createdAt: Date;
}

export class AuditLogDetailDto extends AuditLogDto {
  @ApiProperty({ description: 'Additional metadata', nullable: true })
  metadata?: Record<string, unknown>;

  @ApiProperty({ description: 'IP address', nullable: true })
  ipAddress?: string;

  @ApiProperty({ description: 'User agent', nullable: true })
  userAgent?: string;
}
