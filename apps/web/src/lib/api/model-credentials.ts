import { axiosClient } from './axiosClient';

export interface AiProviderCredentials {
  host: string;
  apiKey?: string;
}

export interface DatabaseCredentials {
  connectionString: string;
}

export interface ModelCredentialsPayload {
  gemini?: AiProviderCredentials;
  openai?: AiProviderCredentials;
  postgres?: DatabaseCredentials;
  mongo?: DatabaseCredentials;
}

export interface ModelCredentialsSummary {
  gemini: { host: string; connected: boolean };
  openai: { host: string; connected: boolean };
  postgres: { connectionString: string; connected: boolean };
  mongo: { connectionString: string; connected: boolean };
}

export const modelCredentialsApi = {
  get: async (): Promise<ModelCredentialsSummary> => {
    const res = await axiosClient.get<ModelCredentialsSummary>('/model-credentials');
    return res.data;
  },

  upsert: async (payload: ModelCredentialsPayload): Promise<{ success: boolean }> => {
    const res = await axiosClient.put<{ success: boolean }>('/model-credentials', payload);
    return res.data;
  },
};
