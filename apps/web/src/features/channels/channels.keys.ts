export const channelsKeys = {
  all: ['channels'] as const,
  list: () => [...channelsKeys.all, 'list'] as const,
  providers: () => [...channelsKeys.all, 'providers'] as const,
  detail: (id: string | null) => [...channelsKeys.all, 'detail', id] as const,
};
