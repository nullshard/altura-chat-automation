import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { AgentConfigRepository } from './agent-config.repository';
import { CreateAgentConfigDto } from './dto/create-agent-config.dto';
import { UpdateAgentConfigDto } from './dto/update-agent-config.dto';
import { ToggleAgentDto } from './dto/toggle-agent.dto';
import { AgentDetailDto } from './dto/agent-detail.dto';
import { AgentType } from './enums/agent-type.enum';

@Injectable()
export class AgentConfigService {
  constructor(private readonly configRepo: AgentConfigRepository) {}

  async create(organizationId: string, dto: CreateAgentConfigDto) {
    const validDs = await this.configRepo.validateDataSources(organizationId, dto.dataSourceIds);
    if (!validDs) {
      throw new BadRequestException(
        'One or more data sources not found or do not belong to your organization'
      );
    }
    const validCh = await this.configRepo.validateChannels(organizationId, dto.channelIds);
    if (!validCh) {
      throw new BadRequestException(
        'One or more channels not found or do not belong to your organization'
      );
    }
    if (dto.toolIds && dto.toolIds.length > 0) {
      const validTools = await this.configRepo.validateTools(organizationId, dto.toolIds);
      if (!validTools) {
        throw new BadRequestException(
          'One or more tools not found or do not belong to your organization'
        );
      }
    }

    const config = await this.configRepo.createConfig({
      organizationId,
      agentType: dto.agentType,
      name: dto.name,
      description: dto.description,
      prompt: dto.prompt,
      model: dto.model,
      memory: dto.memory,
      updatedAt: new Date(),
    } as Parameters<AgentConfigRepository['createConfig']>[0]);

    if (!config) throw new NotFoundException('Failed to create agent config');

    if (dto.dataSourceIds.length > 0) {
      await this.configRepo.linkDataSources(config.id, dto.dataSourceIds);
    }
    if (dto.channelIds.length > 0) {
      await this.configRepo.linkChannels(config.id, dto.channelIds);
    }
    if (dto.toolIds && dto.toolIds.length > 0) {
      await this.configRepo.linkTools(config.id, dto.toolIds);
    }

    return config;
  }

  async findAll(organizationId: string) {
    const configs = await this.configRepo.findConfigsByOrg(organizationId);

    return Promise.all(
      configs.map(async (config) => {
        const extended = config as { model?: string | null; memory?: string | null };
        const dsLinks = await this.configRepo.getDataSourceLinks(config.id);
        const dataSourceIds = dsLinks.map((link) => link.dataSourceId);
        const chLinks = await this.configRepo.getChannelLinks(config.id);
        const channelIds = chLinks.map((link) => link.channelId);
        const tLinks = await this.configRepo.getToolLinks(config.id);
        const toolIds = tLinks.map((link) => link.toolId);

        return {
          agentType: config.agentType,
          name: config.name,
          description: config.description,
          prompt: config.prompt,
          isActive: config.isActive,
          model: extended.model,
          memory: extended.memory,
          dataSourceIds,
          channelIds,
          toolIds,
          createdAt: config.createdAt,
          updatedAt: config.updatedAt,
        };
      })
    );
  }

  async findOne(organizationId: string, agentType: AgentType): Promise<AgentDetailDto> {
    const config = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    if (!config) {
      throw new NotFoundException(`Agent config for ${agentType} not found`);
    }
    const extended = config as { model?: string | null; memory?: string | null };

    const dsLinks = await this.configRepo.getDataSourceLinks(config.id);
    const dataSources = await Promise.all(
      dsLinks.map((link) => this.configRepo.getDataSourceById(link.dataSourceId).then((ds) => ds!))
    );

    const chLinks = await this.configRepo.getChannelLinks(config.id);
    const channelsList = await Promise.all(
      chLinks.map((link) => this.configRepo.getChannelById(link.channelId).then((ch) => ch!))
    );

    const tLinks = await this.configRepo.getToolLinks(config.id);
    const toolsList = await Promise.all(
      tLinks.map((link) => this.configRepo.getToolById(link.toolId).then((t) => t!))
    );

    return {
      agentType: config.agentType,
      name: config.name,
      description: config.description,
      prompt: config.prompt,
      isActive: config.isActive,
      model: extended.model,
      memory: extended.memory,
      dataSources,
      channels: channelsList,
      tools: toolsList,
      createdAt: config.createdAt,
      updatedAt: config.updatedAt,
    };
  }

  async update(organizationId: string, agentType: AgentType, dto: UpdateAgentConfigDto) {
    const existing = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    if (!existing) {
      throw new NotFoundException(`Agent config for ${agentType} not found`);
    }

    if (dto.dataSourceIds) {
      const validDs = await this.configRepo.validateDataSources(organizationId, dto.dataSourceIds);
      if (!validDs) {
        throw new BadRequestException(
          'One or more data sources not found or do not belong to your organization'
        );
      }
    }
    if (dto.channelIds) {
      const validCh = await this.configRepo.validateChannels(organizationId, dto.channelIds);
      if (!validCh) {
        throw new BadRequestException(
          'One or more channels not found or do not belong to your organization'
        );
      }
    }
    if (dto.toolIds) {
      const validTools = await this.configRepo.validateTools(organizationId, dto.toolIds);
      if (!validTools) {
        throw new BadRequestException(
          'One or more tools not found or do not belong to your organization'
        );
      }
    }

    await this.configRepo.updateConfig(existing.id, {
      name: dto.name,
      description: dto.description,
      prompt: dto.prompt,
      model: dto.model,
      memory: dto.memory,
      updatedAt: new Date(),
    } as Parameters<AgentConfigRepository['updateConfig']>[1]);

    if (dto.dataSourceIds) {
      await this.configRepo.unlinkDataSources(existing.id);
      if (dto.dataSourceIds.length > 0) {
        await this.configRepo.linkDataSources(existing.id, dto.dataSourceIds);
      }
    }
    if (dto.channelIds) {
      await this.configRepo.unlinkChannels(existing.id);
      if (dto.channelIds.length > 0) {
        await this.configRepo.linkChannels(existing.id, dto.channelIds);
      }
    }
    if (dto.toolIds) {
      await this.configRepo.unlinkTools(existing.id);
      if (dto.toolIds.length > 0) {
        await this.configRepo.linkTools(existing.id, dto.toolIds);
      }
    }

    const updated = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    return updated!;
  }

  async toggle(organizationId: string, agentType: AgentType, dto: ToggleAgentDto) {
    const existing = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    if (!existing) {
      throw new NotFoundException(`Agent config for ${agentType} not found`);
    }

    const updated = await this.configRepo.updateConfigReturning(existing.id, {
      isActive: dto.isActive,
      updatedAt: new Date(),
    } as Parameters<AgentConfigRepository['updateConfigReturning']>[1]);
    return updated!;
  }

  async attachTool(organizationId: string, agentType: AgentType, toolId: string) {
    const config = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    if (!config) {
      throw new NotFoundException(`Agent config for ${agentType} not found`);
    }

    const validTools = await this.configRepo.validateTools(organizationId, [toolId]);
    if (!validTools) {
      throw new BadRequestException(
        'One or more tools not found or do not belong to your organization'
      );
    }

    const created = await this.configRepo.attachTool(config.id, toolId);
    return created!;
  }

  async detachTool(organizationId: string, agentType: AgentType, toolId: string) {
    const config = await this.configRepo.findConfigByOrgAndType(organizationId, agentType);
    if (!config) {
      throw new NotFoundException(`Agent config for ${agentType} not found`);
    }

    await this.configRepo.detachTool(config.id, toolId);
    return { message: 'Tool detached successfully' };
  }
}
