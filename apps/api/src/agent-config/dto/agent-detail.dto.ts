import { ApiProperty } from '@nestjs/swagger';
import { AgentType } from '../enums/agent-type.enum';

export class AgentDetailDto {
  @ApiProperty({ enum: AgentType })
  agentType: AgentType;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false })
  description?: string;

  @ApiProperty({ required: false })
  prompt?: string;

  @ApiProperty({ required: false })
  model?: string;

  @ApiProperty({ required: false })
  memory?: string;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ type: [Object] })
  dataSources: Array<{ id: string; name: string; type: string }>;

  @ApiProperty({ type: [Object] })
  channels: Array<{ id: string; name: string; type: string }>;

  @ApiProperty({ type: [Object] })
  tools: Array<{ id: string; name: string; type: string }>;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
