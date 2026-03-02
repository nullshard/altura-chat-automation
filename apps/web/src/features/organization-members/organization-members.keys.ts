export const organizationMembersKeys = {
  all: ['organization-members'] as const,
  list: (organizationId: string) => [...organizationMembersKeys.all, organizationId] as const,
};
