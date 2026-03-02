import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsObject } from 'class-validator';

export class ExecuteAgentDto {
  @ApiProperty({
    description: 'The type of agent to execute (e.g. sales, support)',
    example: 'sales',
  })
  @IsString()
  @IsNotEmpty()
  agentType: string;

  @ApiProperty({
    description: 'Input data payload for the agent',
    required: true,
    example: { query: 'Hello' },
  })
  @IsObject()
  @IsNotEmpty()
  input: Record<string, any>;
}
