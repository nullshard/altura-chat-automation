import { axiosClient } from './axiosClient';

export type AgentType = 'SALES' | 'SUPPORT' | 'CODE_ASSISTANT';

export interface AgentSummary {
  agentType: AgentType;
  name: string;
  description?: string;
  prompt?: string;
  isActive: boolean;
  model?: string;
  memory?: string;
  dataSourceIds: string[];
  channelIds: string[];
  toolIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AgentDataSourceRef {
  id: string;
  name: string;
  type: string;
}

export interface AgentDetail {
  agentType: AgentType;
  name: string;
  description?: string;
  prompt?: string;
  isActive: boolean;
  model?: string;
  memory?: string;
  dataSources: AgentDataSourceRef[];
  channels: AgentDataSourceRef[];
  tools: AgentDataSourceRef[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateAgentConfigBody {
  agentType: AgentType;
  name: string;
  description?: string;
  prompt?: string;
  model?: string;
  memory?: string;
  dataSourceIds: string[];
  channelIds: string[];
  toolIds?: string[];
}

export interface UpdateAgentConfigBody {
  name?: string;
  description?: string;
  prompt?: string;
  model?: string;
  memory?: string;
  dataSourceIds?: string[];
  channelIds?: string[];
  toolIds?: string[];
}

export const agentConfigApi = {
  list: async (): Promise<AgentSummary[]> => {
    const res = await axiosClient.get<AgentSummary[]>('/agents');
    return res.data;
  },

  get: async (agentType: AgentType): Promise<AgentDetail> => {
    const res = await axiosClient.get<AgentDetail>(`/agents/${agentType}`);
    return res.data;
  },

  create: async (body: CreateAgentConfigBody): Promise<AgentDetail> => {
    const res = await axiosClient.post<AgentDetail>('/agents', body);
    return res.data;
  },

  update: async (agentType: AgentType, body: UpdateAgentConfigBody): Promise<AgentDetail> => {
    const res = await axiosClient.put<AgentDetail>(`/agents/${agentType}`, body);
    return res.data;
  },
};
