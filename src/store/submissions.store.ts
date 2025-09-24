import { create } from 'zustand';
import getErrorMessage from '@/restApi/helper.api';
import { groupBy } from 'lodash';
import dayjs from 'dayjs';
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
import { group } from 'node:console';

interface AuthState {
  submissionList: submissionList | null;
  submissionData: submissionType | null;
  submissionTotal: number;
  submissionListGroupedByMonth: groupedSubmissionType[];
  submissionApprovedTotal: number;
  submissionRejectedTotal: number;
  submissionApprovedCostTotal: number;
  submissionCostTotal: number;
  isLoading: boolean;
  error: string | null;
  getAllSubmission: (payload?: string) => Promise<void>;
  getOneSubmission: (id: string) => Promise<void>;
  updateSubmission: (id: string, data: any) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
  getTotalApprovedSubmissions: (payload?: string) => Promise<void>;
  getTotalRejectedSubmissions: (payload?: string) => Promise<void>;
}

const submissionStore = create<AuthState>((set) => ({
  submissionList: null,
  submissionData: null,
  submissionListGroupedByMonth: [],
  submissionTotal: 0,
  submissionApprovedTotal: 0,
  submissionRejectedTotal: 0,
  submissionApprovedCostTotal: 0,
  submissionCostTotal: 0,
  isLoading: false,
  error: null,

  getTotalApprovedSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      set({
        submissionApprovedTotal: response.data.items.filter(
          (item) => item.status == 'approved'
        ).length,
        isLoading: false,
      });
    } catch (e) {
      set({
        isLoading: false,
        error: getErrorMessage(e, 'failed. Please try again.'),
      });
    }
  },

  getTotalRejectedSubmissions: async () => {
    set({ isLoading: true });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      set({
        submissionRejectedTotal: response.data.items.filter(
          (item) => item.status === 'rejected'
        ).length,
        isLoading: false,
      });
    } catch (e) {
      set({
        isLoading: false,
        error: getErrorMessage(e, 'failed. Please try again.'),
      });
    }
  },

  getAllSubmission: async (payload?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      const approvedDataTotal = response.data.items
        .filter((data) => data.status === 'APPROVED')
        .reduce((sum, data) => sum + data.totalAmount, 0);
      const allDataTotal = response.data.items
        .filter((data) => data.status != 'APPROVED')
        .reduce((sum, data) => sum + data.totalAmount, 0);
      const itemsWithMonth = response.data.items.map((item) => ({
        ...item,
        createdAt: dayjs(item.createdAt).format('MMMM'),
      }));
      const itemGroupByMonth = groupBy(itemsWithMonth, 'createdAt');
      const finalDataWithGroupedMonth = Object.entries(itemGroupByMonth).map(
        ([month, items]) => ({
          month,
          items,
        })
      );
      set({
        submissionList: response.data,
        submissionTotal: response.data.items.length,
        submissionApprovedCostTotal: approvedDataTotal,
        submissionCostTotal: allDataTotal,
        submissionListGroupedByMonth: finalDataWithGroupedMonth,
        isLoading: false,
      });
    } catch (error) {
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
}));

export default submissionStore;
