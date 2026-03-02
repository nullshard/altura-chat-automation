export const organizationsKeys = {
  all: ['organizations'] as const,
  list: () => [...organizationsKeys.all, 'list'] as const,
  detail: (id: string) => [...organizationsKeys.all, 'detail', id] as const,
};
