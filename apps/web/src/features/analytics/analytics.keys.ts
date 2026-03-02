export const analyticsKeys = {
  all: ['analytics'] as const,
  summary: () => [...analyticsKeys.all, 'summary'] as const,
  metrics: (queryKey: string = 'default') => [...analyticsKeys.all, 'metrics', queryKey] as const,
  executionsOverTime: (queryKey: string = 'default') =>
    [...analyticsKeys.all, 'executions-over-time', queryKey] as const,
};
