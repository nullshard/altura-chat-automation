export const modelCredentialsKeys = {
  all: ['model-credentials'] as const,
  summary: () => [...modelCredentialsKeys.all, 'summary'] as const,
};
