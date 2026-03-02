import { axiosClient } from './axiosClient';

export type DataSourceType =
  | 'POSTGRES'
  | 'MONGODB'
  | 'GOOGLE_SHEETS'
  | 'HTTP_API'
  | 'CSV'
  | 'EXCEL_ONLINE'
  | 'WEBHOOK';

export interface ConnectorMetadata {
  type: DataSourceType;
  name: string;
  description: string;
  requiresOAuth: boolean;
  configSchema: Record<string, unknown>;
}

export interface DataSourceListItem {
  id: string;
  name: string;
  type: DataSourceType;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDataSourceBody {
  name: string;
  type: DataSourceType;
  config: Record<string, unknown>;
  isActive?: boolean;
}

export interface UpdateDataSourceBody {
  name?: string;
  type?: DataSourceType;
  config?: Record<string, unknown>;
  isActive?: boolean;
}

export interface TestConnectionResult {
  status: 'SUCCESS' | 'FAILURE';
  message: string;
}

export interface ValidateDataSourceBody {
  type: DataSourceType;
  config: Record<string, unknown>;
}

export interface ValidateDataSourceResult {
  valid: boolean;
  errors?: string[];
}

export const datasourcesApi = {
  getConnectors: async (): Promise<ConnectorMetadata[]> => {
    const res = await axiosClient.get<ConnectorMetadata[]>('/datasources/connectors');
    return res.data;
  },

  list: async (): Promise<DataSourceListItem[]> => {
    const res = await axiosClient.get<DataSourceListItem[]>('/datasources');
    return res.data;
  },

  create: async (body: CreateDataSourceBody) => {
    const res = await axiosClient.post('/datasources', body);
    return res.data;
  },

  update: async (id: string, body: UpdateDataSourceBody) => {
    const res = await axiosClient.put(`/datasources/${id}`, body);
    return res.data;
  },

  remove: async (id: string): Promise<void> => {
    await axiosClient.delete(`/datasources/${id}`);
  },

  testConnection: async (id: string): Promise<TestConnectionResult> => {
    const res = await axiosClient.post<TestConnectionResult>(`/datasources/${id}/test`);
    return res.data;
  },

  validate: async (body: ValidateDataSourceBody): Promise<ValidateDataSourceResult> => {
    const res = await axiosClient.post<ValidateDataSourceResult>('/datasources/validate', body);
    return res.data;
  },

  uploadCsv: async (id: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));
    const res = await axiosClient.post(`/datasources/${id}/upload-csv`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
