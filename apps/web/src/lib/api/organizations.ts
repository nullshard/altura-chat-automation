import { axiosClient } from './axiosClient';

export interface OrganizationListItem {
  id: string;
  name: string;
  role: string;
}

export interface OrganizationDetail {
  id: string;
  name: string;
  [key: string]: unknown;
}

export const organizationsApi = {
  list: async (): Promise<OrganizationListItem[]> => {
    const res = await axiosClient.get<OrganizationListItem[]>('/organizations');
    return res.data;
  },

  create: async (name: string): Promise<OrganizationDetail> => {
    const res = await axiosClient.post<OrganizationDetail>('/organizations', { name });
    return res.data;
  },

  get: async (id: string): Promise<OrganizationDetail> => {
    const res = await axiosClient.get<OrganizationDetail>(`/organizations/${id}`);
    return res.data;
  },
};
