import { useQuery } from '@tanstack/react-query';
import { agentConfigApi } from '@/lib/api';
import { agentConfigKeys } from './agent-config.keys';

export const useAgentConfigs = () => {
  return useQuery({
    queryKey: agentConfigKeys.list(),
    queryFn: () => agentConfigApi.list(),
  });
};
type AgentType = Parameters<typeof agentConfigApi.get>[0];
export const useAgentConfig = (agentType: AgentType | null | undefined) => {
  return useQuery({
    queryKey: agentType ? agentConfigKeys.detail(agentType) : agentConfigKeys.all,
    queryFn: () => {
      if (!agentType) {
        throw new Error('agentType is required');
      }
      return agentConfigApi.get(agentType);
    },
    enabled: !!agentType,
  });
};
