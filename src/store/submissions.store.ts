import { create } from 'zustand';
import getErrorMessage from '@/restApi/helper.api';
import {
  createSubmissions,
  editSubmissions,
  getAllSubmission,
  getOneSubmissions,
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

interface AuthState {
  role: string;
  userId: string;
  setRole: (role: string) => { role?: string };
  setUserId: (userId: string) => { userId?: string };
  submissionList: submissionList | null;
  submissionListGroupedByDay: groupedSubmissionType[];
  submissionData: submissionType | null;
  isLoading: boolean;
  error: string | null;
  getAllSubmission: (payload?: string) => Promise<void>;
  getOneSubmission: (id: string) => Promise<void>;
  getSubmissionGroupedByDay: () => Promise<void>;
  updateSubmission: (id: string, data: any) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
}

const submissionStore = create<AuthState>((set, get) => ({
  role: '',
  userId: '',
  setRole: (role: string) => ({ role }),
  setUserId: (userId: string) => ({ userId }),
  submissionList: null,
  submissionListGroupedByDay: [],
  submissionData: null,
  isLoading: false,
  error: null,

  getAllSubmission: async (payload?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      set({
        submissionList: response.data,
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
  getOneSubmission: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await getOneSubmissions(id);

      set({
        submissionData: data,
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
  updateSubmission: async (id: string, data: any) => {
    set({ isLoading: true, error: null });
    try {
      await editSubmissions(id, data);

      set({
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
  createSubmission: async (data: createSubmission) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createSubmissions(data);
      const id = response.data.id;
      window.location.href = `${listed.submissionDetail}?id=${id}`;

      set({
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
      const finalData = Object.entries(groupedByDay).map(([day, items]) => ({
        day,
        items: items,
      }));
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
      }
    }
  },
}));

export default submissionStore;
