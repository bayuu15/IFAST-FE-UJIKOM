// src/api/authAPI.ts
import apiClient from './base.api';
import { RolePermission } from './utils/user';

export interface ListRolePermissionData {
  total_items: number;
  page: number;
  limit: number;
  total_pages: number;
  items: RolePermission[];
}

export interface RolePermissionResponse {
  status: boolean;
  message: string;
  data: ListRolePermissionData;
}

export const getRolePermisssion = async (
  payload?: string
): Promise<RolePermissionResponse> => {
  const response = await apiClient.get<RolePermissionResponse>(
    `/api/v1/role-permission/show-all?${payload}`,
    {
      headers: { 'ngrok-skip-browser-warning': 'true' },
    }
  );
  return response.data;
};

export const deleteRolePermisssion = async (
  id: string
): Promise<RolePermissionResponse> => {
  const response = await apiClient.delete<RolePermissionResponse>(
    `/api/v1/role-permission/delete/id?${id}`,
    {
      headers: { 'ngrok-skip-browser-warning': 'true' },
    }
  );
  return response.data;
};
