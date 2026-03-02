import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import {
  agentConfig,
  agentDataSource,
  agentChannel,
  agentTool,
  dataSource,
  channel,
  tool,
} from '@repo/drizzle';
import { eq, and, inArray, count } from 'drizzle-orm';
import { AgentType } from './enums/agent-type.enum';

@Injectable()
export class AgentConfigRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async createConfig(data: typeof agentConfig.$inferInsert) {
    const [config] = await this.drizzle.db.insert(agentConfig).values(data).returning();
    return config;
  }

  async findConfigsByOrg(organizationId: string) {
    return this.drizzle.db
      .select()
      .from(agentConfig)
      .where(eq(agentConfig.organizationId, organizationId));
  }

  async findConfigByOrgAndType(organizationId: string, agentType: AgentType) {
    const [config] = await this.drizzle.db
      .select()
      .from(agentConfig)
      .where(
        and(eq(agentConfig.organizationId, organizationId), eq(agentConfig.agentType, agentType))
      );
    return config;
  }

  async findConfigById(id: string) {
    const [config] = await this.drizzle.db.select().from(agentConfig).where(eq(agentConfig.id, id));
    return config;
  }

  async updateConfig(id: string, data: Partial<typeof agentConfig.$inferInsert>): Promise<any> {
    return this.drizzle.db
      .update(agentConfig)
      .set(data as any)
      .where(eq(agentConfig.id, id));
  }

  async updateConfigReturning(id: string, data: Partial<typeof agentConfig.$inferInsert>) {
    const [updated] = await this.drizzle.db
      .update(agentConfig)
      .set(data as any)
      .where(eq(agentConfig.id, id))
      .returning();
    return updated;
  }

  // --- Data Source Links ---
  async linkDataSources(configId: string, dataSourceIds: string[]): Promise<any> {
    if (dataSourceIds.length === 0) return;
    return this.drizzle.db
      .insert(agentDataSource)
      .values(dataSourceIds.map((dataSourceId) => ({ agentConfigId: configId, dataSourceId })));
  }

  async unlinkDataSources(configId: string): Promise<any> {
    return this.drizzle.db
      .delete(agentDataSource)
      .where(eq(agentDataSource.agentConfigId, configId));
  }

  async countDataSources(configId: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentDataSource)
      .where(eq(agentDataSource.agentConfigId, configId));
    return row?.count ?? 0;
  }

  async getDataSourceLinks(configId: string) {
    return this.drizzle.db
      .select()
      .from(agentDataSource)
      .where(eq(agentDataSource.agentConfigId, configId));
  }

  async getDataSourceById(id: string) {
    const [ds] = await this.drizzle.db
      .select({ id: dataSource.id, name: dataSource.name, type: dataSource.type })
      .from(dataSource)
      .where(eq(dataSource.id, id));
    return ds;
  }

  // --- Channel Links ---
  async linkChannels(configId: string, channelIds: string[]): Promise<any> {
    if (channelIds.length === 0) return;
    return this.drizzle.db
      .insert(agentChannel)
      .values(channelIds.map((channelId) => ({ agentConfigId: configId, channelId })));
  }

  async unlinkChannels(configId: string): Promise<any> {
    return this.drizzle.db.delete(agentChannel).where(eq(agentChannel.agentConfigId, configId));
  }

  async countChannels(configId: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentChannel)
      .where(eq(agentChannel.agentConfigId, configId));
    return row?.count ?? 0;
  }

  async getChannelLinks(configId: string) {
    return this.drizzle.db
      .select()
      .from(agentChannel)
      .where(eq(agentChannel.agentConfigId, configId));
  }

  async getChannelById(id: string) {
    const [ch] = await this.drizzle.db
      .select({ id: channel.id, name: channel.name, type: channel.type })
      .from(channel)
      .where(eq(channel.id, id));
    return ch;
  }

  // --- Tool Links ---
  async linkTools(configId: string, toolIds: string[]): Promise<any> {
    if (toolIds.length === 0) return;
    return this.drizzle.db
      .insert(agentTool)
      .values(toolIds.map((toolId) => ({ agentConfigId: configId, toolId })));
  }

  async unlinkTools(configId: string): Promise<any> {
    return this.drizzle.db.delete(agentTool).where(eq(agentTool.agentConfigId, configId));
  }

  async countTools(configId: string) {
    const [row] = await this.drizzle.db
      .select({ count: count() })
      .from(agentTool)
      .where(eq(agentTool.agentConfigId, configId));
    return row?.count ?? 0;
  }

  async getToolLinks(configId: string) {
    return this.drizzle.db.select().from(agentTool).where(eq(agentTool.agentConfigId, configId));
  }

  async getToolById(id: string) {
    const [t] = await this.drizzle.db
      .select({ id: tool.id, name: tool.name, type: tool.type })
      .from(tool)
      .where(eq(tool.id, id));
    return t;
  }

  async attachTool(configId: string, toolId: string) {
    const [created] = await this.drizzle.db
      .insert(agentTool)
      .values({ agentConfigId: configId, toolId })
      .returning();
    return created;
  }

  async detachTool(configId: string, toolId: string): Promise<any> {
    return this.drizzle.db
      .delete(agentTool)
      .where(and(eq(agentTool.agentConfigId, configId), eq(agentTool.toolId, toolId)));
  }

  // --- Validation helpers ---
  async validateDataSources(organizationId: string, dataSourceIds: string[]) {
    const rows = await this.drizzle.db
      .select({ id: dataSource.id })
      .from(dataSource)
      .where(
        and(eq(dataSource.organizationId, organizationId), inArray(dataSource.id, dataSourceIds))
      );
    return rows.length === dataSourceIds.length;
  }

  async validateChannels(organizationId: string, channelIds: string[]) {
    const rows = await this.drizzle.db
      .select({ id: channel.id })
      .from(channel)
      .where(and(eq(channel.organizationId, organizationId), inArray(channel.id, channelIds)));
    return rows.length === channelIds.length;
  }

  async validateTools(organizationId: string, toolIds: string[]) {
    const rows = await this.drizzle.db
      .select({ id: tool.id })
      .from(tool)
      .where(and(eq(tool.organizationId, organizationId), inArray(tool.id, toolIds)));
    return rows.length === toolIds.length;
  }
}
