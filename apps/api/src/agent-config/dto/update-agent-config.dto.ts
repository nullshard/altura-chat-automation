import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateAgentConfigDto } from './create-agent-config.dto';

export class UpdateAgentConfigDto extends PartialType(
  OmitType(CreateAgentConfigDto, ['agentType'] as const)
) {}
