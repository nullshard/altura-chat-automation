export const datasourcesKeys = {
  all: ['datasources'] as const,
  connectors: () => [...datasourcesKeys.all, 'connectors'] as const,
  list: () => [...datasourcesKeys.all, 'list'] as const,
  detail: (id: string) => [...datasourcesKeys.all, 'detail', id] as const,
};
