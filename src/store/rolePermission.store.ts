import { create } from 'zustand';
import getErrorMessage from '@/restApi/helper.api';
import {
  getRolePermisssion,
  deleteRolePermisssion,
  ListRolePermissionData,
  RolePermissionResponse,
} from '@/restApi/rolePermission.api';
import Swal from 'sweetalert2';

interface RolePermissionState {
  rolePermission: ListRolePermissionData | null;
  isLoading: boolean;
  error: string | null;
  getAllRolePermission: (payload?: string) => Promise<void>;
  //   createHirarky: (data: HirarkyReq) => Promise<void>;
  deleteRolePermission: (id: string) => Promise<void>;
}

const rolePermissionStore = create<RolePermissionState>((set) => ({
  rolePermission: null,
  isLoading: false,
  error: null,

  getAllRolePermission: async (payload?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response: RolePermissionResponse = await getRolePermisssion(
        payload
      );
      set({
        rolePermission: response.data,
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
  deleteRolePermission: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'Deleted!',
            text: 'Your file has been deleted.',
            icon: 'success',
          });
        }
      });
      const response: RolePermissionResponse = await deleteRolePermisssion(id);
      set({ rolePermission: response.data, isLoading: false });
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

export default rolePermissionStore;
