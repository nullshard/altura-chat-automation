import { axiosClient } from './axiosClient';

export interface ExecuteAgentBody {
  agentType: string;
  input: Record<string, any>;
}

// The backend returns AgentExecution; we keep it loose for now.
export type ExecuteAgentResponse = any;

export const agentsApi = {
  execute: async (body: ExecuteAgentBody): Promise<ExecuteAgentResponse> => {
    const res = await axiosClient.post('/agents/execute', body);
    return res.data;
  },
};
