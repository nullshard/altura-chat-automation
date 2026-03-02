import { axiosClient } from './axiosClient';

export type ChannelType = 'WHATSAPP' | 'EMAIL' | 'INSTAGRAM' | 'FACEBOOK_MESSENGER' | 'WEBHOOK';

export interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  isActive: boolean;
  status: 'ACTIVE' | 'ERROR' | 'INACTIVE' | null;
  lastTestedAt: string | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Channel with decrypted config (for edit form). */
export interface ChannelDetail extends Channel {
  config: Record<string, unknown>;
}

export interface CreateChannelBody {
  name: string;
  type: ChannelType;
  config: Record<string, unknown>;
  isActive?: boolean;
}

export interface UpdateChannelBody {
  name?: string;
  type?: ChannelType;
  config?: Record<string, unknown>;
  isActive?: boolean;
}

export interface ValidateChannelBody {
  type: ChannelType;
  config: Record<string, unknown>;
}

export interface ValidateChannelResult {
  valid: boolean;
  errors?: string[];
}

export interface TestChannelResult {
  status: 'SUCCESS' | 'FAILURE';
  message: string;
}

export interface ProviderField {
  name: string;
  type: 'string' | 'number' | 'boolean';
  required: boolean;
  description: string;
}

export interface ProviderMetadata {
  type: ChannelType;
  name: string;
  description: string;
  requiresOAuth: boolean;
  configSchema: {
    fields: ProviderField[];
  };
}

export const channelsApi = {
  list: async (): Promise<Channel[]> => {
    const res = await axiosClient.get<Channel[]>('/channels');
    return res.data;
  },

  get: async (id: string): Promise<ChannelDetail> => {
    const res = await axiosClient.get<ChannelDetail>(`/channels/${id}`);
    return res.data;
  },

  create: async (body: CreateChannelBody): Promise<Channel> => {
    const res = await axiosClient.post<Channel>('/channels', body);
    return res.data;
  },

  update: async (id: string, body: UpdateChannelBody): Promise<Channel> => {
    const res = await axiosClient.put<Channel>(`/channels/${id}`, body);
    return res.data;
  },

  remove: async (id: string): Promise<void> => {
    await axiosClient.delete(`/channels/${id}`);
  },

  test: async (id: string): Promise<TestChannelResult> => {
    const res = await axiosClient.post<TestChannelResult>(`/channels/${id}/test`);
    return res.data;
  },

  validate: async (body: ValidateChannelBody): Promise<ValidateChannelResult> => {
    const res = await axiosClient.post<ValidateChannelResult>('/channels/validate', body);
    return res.data;
  },

  providers: async (): Promise<ProviderMetadata[]> => {
    const res = await axiosClient.get<ProviderMetadata[]>('/channels/providers');
    return res.data;
  },
};
