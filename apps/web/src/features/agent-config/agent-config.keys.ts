export const agentConfigKeys = {
  all: ['agent-config'] as const,
  list: () => [...agentConfigKeys.all, 'list'] as const,
  detail: (agentType: string) => [...agentConfigKeys.all, 'detail', agentType] as const,
};
