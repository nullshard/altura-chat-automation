import { AgentType } from './../../../../../packages/drizzle/src/schema.d';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { agentConfigApi } from '@/lib/api';
import { agentConfigKeys } from './agent-config.keys';

export const useUpsertAgentConfig = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      agentType: AgentType;
      body: never; // Adjust the type as needed
      isNew: boolean;
    }) => {
      const { agentType, body, isNew } = params;
      if (isNew) {
        return agentConfigApi.create(body);
      }
      return agentConfigApi.update(agentType, body);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: agentConfigKeys.all });
      queryClient.invalidateQueries({ queryKey: agentConfigKeys.detail(data.agentType) });
    },
  });
};
