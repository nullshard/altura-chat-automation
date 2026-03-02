import { IsString, IsEnum, IsOptional, IsArray, IsUUID, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AgentType } from '../enums/agent-type.enum';

export class CreateAgentConfigDto {
  @ApiProperty({ enum: AgentType, example: AgentType.SALES })
  @IsEnum(AgentType)
  agentType: AgentType;

  @ApiProperty({ example: 'Sales Agent' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({ example: 'Handles sales queries', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'You are a helpful sales assistant...', required: false })
  @IsString()
  @IsOptional()
  prompt?: string;

  @ApiProperty({ example: 'gemini-3-pro', required: false })
  @IsString()
  @IsOptional()
  model?: string;

  @ApiProperty({ example: 'postgres-primary', required: false })
  @IsString()
  @IsOptional()
  memory?: string;

  @ApiProperty({ example: ['uuid1', 'uuid2'], type: [String] })
  @IsArray()
  @IsUUID('4', { each: true })
  dataSourceIds: string[];

  @ApiProperty({ example: ['uuid3'], type: [String] })
  @IsArray()
  @IsUUID('4', { each: true })
  channelIds: string[];

  @ApiProperty({ example: ['uuid4', 'uuid5'], type: [String], required: false })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  toolIds?: string[];
}
