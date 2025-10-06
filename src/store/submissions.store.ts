import { create } from 'zustand';
import getErrorMessage from '@/restApi/helper.api';
import {
  createSubmissions,
  editSubmissions,
  getAllSubmission,
  getOneSubmissions,
  approveSubmissions,
} from '@/restApi/submission.api';
import Swal from 'sweetalert2';
import {
  createSubmission,
  groupedSubmissionType,
  submissionList,
  submissionResponse,
  submissionType,
} from '@/restApi/utils/submission';
import { listed } from '@/constant/listed';
import { AxiosError } from 'axios';
import { groupBy } from 'lodash';
import dayjs from 'dayjs';
import { addSubmission } from '@/type/submission';

interface AuthState {
  showAllSubmissions: boolean;
  setShowAllSubmissions: (showAllSubmissions: boolean) => void;
  onlyMine: boolean;
  setOnlyMine: (onlyMine: boolean) => void;
  onlyNeedApproval: boolean;
  setOnlyNeedApproval: (onlyNeedApproval: boolean) => void;
  role: string;
  userId: string;
  setUserId: (userId: string) => void;
  setRole: (role: string) => void;
  submissionList: submissionList | null;
  submissionListGroupedByDay: groupedSubmissionType[];
  submissionData: submissionType | null;
  isLoading: boolean;
  error: string | null;
  getAllSubmission: (payload?: string) => Promise<void>;
  getOneSubmission: (id: string) => Promise<void>;
  getSubmissionGroupedByDay: () => Promise<void>;
  updateSubmission: (id: string, data: addSubmission) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
  approveSubmissions: (id: string) => Promise<void>;
}

const submissionStore = create<AuthState>((set, get) => ({
  showAllSubmissions: true,
  setShowAllSubmissions: (showAllSubmissions: boolean) =>
    set(() => ({ showAllSubmissions })),
  onlyMine: false,
  setOnlyMine: (onlyMine) => set(() => ({ onlyMine })),
  onlyNeedApproval: false,
  setOnlyNeedApproval: (onlyNeedApproval) => set(() => ({ onlyNeedApproval })),
  role: localStorage.getItem('role') || '',
  userId: localStorage.getItem('userId') || '',
  setRole: (role) => set(() => ({ role })),
  setUserId: (userId) => set(() => ({ userId })),
  submissionList: null,
  submissionListGroupedByDay: [],
  submissionData: null,
  isLoading: false,
  error: null,

  getAllSubmission: async (payload?: string) => {
    set({ isLoading: true, error: null });
    const { role, userId, onlyMine, onlyNeedApproval, showAllSubmissions } =
      get();

    try {
      const response: submissionResponse = await getAllSubmission(payload);
      console.log(role, userId);
      let data;
      if (role === 'ADMIN') {
        data = response.data.items.filter((item) => item.status !== 'DRAFT');
      } else if (onlyMine) {
        data = response.data.items.filter((item) => item.userId === userId);
      } else if (onlyNeedApproval) {
        data = response.data.items.filter((item) => {
          const userApproval = item.approval.find(
            (a) => a.approverId === userId
          );
          if (!userApproval) return false;
          if (userApproval.status !== 'PENDING') return false;
          const hasPendingBeforeMe = item.approval.some(
            (a) => a.sequence < userApproval.sequence && a.status === 'PENDING'
          );
          return !hasPendingBeforeMe;
        });
      } else if (showAllSubmissions) {
        data = response.data.items.filter((item) => {
          const isOwner = String(item.userId) === String(userId);
          if (isOwner) return item.userId == userId;
          const userApproval = item.approval.find(
            (a) => a.approverId === userId
          );
          if (!userApproval) return false;
          if (userApproval.status !== 'PENDING') return false;
          const hasPendingBeforeMe = item.approval.some(
            (a) => a.sequence < userApproval.sequence && a.status === 'PENDING'
          );
          return !hasPendingBeforeMe;
        });
      } else {
        data = response.data.items.filter((item) => {
          const isOwner = String(item.userId) === String(userId);
          if (isOwner) return item.userId == userId;
          const userApproval = item.approval.find(
            (a) => a.approverId === userId
          );
          if (!userApproval) return false;
          if (userApproval.status !== 'PENDING') return false;
          const hasPendingBeforeMe = item.approval.some(
            (a) => a.sequence < userApproval.sequence && a.status === 'PENDING'
          );
          return !hasPendingBeforeMe;
        });
      }
      const finalData = {
        ...response.data,
        items: data,
      };
      set({
        submissionList: finalData,
        isLoading: false,
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'An unexpected error occurred. Please try again.',
        });
        set({
          error: 'An unexpected error occurred. Please try again.',
          isLoading: false,
        });
      }
    }
  },
  getOneSubmission: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await getOneSubmissions(id);

      set({
        submissionData: data,
        isLoading: false,
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'An unexpected error occurred. Please try again.',
        });
        set({
          error: 'An unexpected error occurred. Please try again.',
          isLoading: false,
        });
      }
    }
  },
  updateSubmission: async (id: string, data: addSubmission) => {
    set({ isLoading: true, error: null });
    try {
      await editSubmissions(id, data);

      set({
        isLoading: false,
      });
    } catch (error) {
      if (error instanceof Error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'An unexpected error occurred. Please try again.',
        });
        set({
          error: 'An unexpected error occurred. Please try again.',
          isLoading: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'An unexpected error occurred. Please try again.',
        });
        set({
          error: 'An unexpected error occurred. Please try again.',
          isLoading: false,
        });
      }
    }
  },
  createSubmission: async (data: createSubmission) => {
    set({ isLoading: true, error: null });
    console.log('createSubmission', data);
    try {
      const response = await createSubmissions(data);
      console.log('Response:', response);

      const id = response.data?.id;

      if (!id) {
        return;
      }

      window.location.href = `${listed.submissionDetail}?id=${id}`;
      set({ isLoading: false });
    } catch (error) {
      if (error instanceof Error) {
        console.log('Error di createSubmission:', error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else {
        console.log('Error di createSubmission:', error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'An unexpected error occurred. Please try again.',
        });
        set({
          error: 'An unexpected error occurred. Please try again.',
          isLoading: false,
        });
      }
    }
  },
  getSubmissionGroupedByDay: async () => {
    set({ isLoading: true, error: null });
    const { role, userId } = get();
    try {
      const res = await getAllSubmission();
      const data = res.data;
      const newData = data.items.map((item) => ({
        ...item,
        createdAt: dayjs(item.createdAt).format('DD-MMMM-YYYY'),
      }));
      const filteredData =
        role === 'ADMIN'
          ? newData.filter(
              (item) => item.status != 'DRAFT' && item.status != 'PENDING'
            )
          : newData.filter(
              (item) => item.status != 'DRAFT' || item.userId === userId
            );
      const groupedByDay = groupBy(filteredData, (item) => item.createdAt);
      const groupedData = Object.entries(groupedByDay).map(([day, items]) => ({
        day,
        items: items,
      }));
      const finalData = groupedData.reverse();
      set({
        submissionListGroupedByDay: finalData,
        isLoading: false,
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else if (error instanceof Error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else {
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
    }
  },
  approveSubmissions: async (id) => {
    const status = 'APPROVED';
    try {
      await approveSubmissions(id, status);
    } catch (error) {
      if (error instanceof AxiosError) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else if (error instanceof Error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: getErrorMessage(error, 'failed. Please try again.'),
        });
        set({
          error: getErrorMessage(error, 'failed. Please try again.'),
          isLoading: false,
        });
      } else {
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
    }
  },
}));

export default submissionStore;
