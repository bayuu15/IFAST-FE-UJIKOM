// src/api/authAPI.ts
import apiClient from './base.api';
import { Permission } from './utils/user';

export interface ListPermissionData {
  total_items: number;
  page: number;
  limit: number;
  total_pages: number;
  items: Permission[];
}

export interface PermissionResponse {
  status: boolean;
  message: string;
  data: ListPermissionData;
}

export interface PermissionReq {
  id: string;
  name: string;
  description: string;
}

export const getPermisssion = async (
  payload?: string
): Promise<PermissionResponse> => {
  const response = await apiClient.get<PermissionResponse>(
    `/api/v1/permission/show-all?${payload}`,
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'ngrok-skip-browser-warning': 'true',
      },
    }
  );
  return response.data;
};
