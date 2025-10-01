import getErrorMessage from '@/restApi/helper.api';
import {
  getPermisssion,
  ListPermissionData,
  PermissionResponse,
} from '@/restApi/permission.api';
import Swal from 'sweetalert2';
import { create } from 'zustand';

type PermissionState = {
  permissionList: ListPermissionData | null;
  isLoading: boolean;
  error: string | null;
  getAllPermission: (payload: string) => Promise<void>;
  // createPermission: (data: PermissionReq) => Promise<void>;
};

export const PermissionStore = create<PermissionState>((set) => ({
  permissionList: null,
  isLoading: false,
  error: null,
  getAllPermission: async (payload?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response: PermissionResponse = await getPermisssion(payload);
      set({
        permissionList: response.data,
        isLoading: false,
      });
    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: getErrorMessage(error, 'failed. Please try again.'),
      });
      set({
        error: getErrorMessage(error, 'failed. Please try again.'),
        isLoading: false,
      });
    }
  },
}));
