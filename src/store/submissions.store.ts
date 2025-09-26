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

interface AuthState {
  submissionList: submissionList | null;
  submissionData: submissionType | null;
  submissionListGroupedByDay: groupedSubmissionType[];
  totalApprovedSubmissions: number;
  totalRejectedSubmissions: number;
  totalPendingSubmissions: number;
  totalAmountApprovedSubmission: number;
  totalAmountTentativeSubmission: number;
  totalDraftSubmission: number;
  isLoading: boolean;
  error: string | null;
  getAllSubmission: (payload?: string) => Promise<void>;
  getOneSubmission: (id: string) => Promise<void>;
  getSubmissionGroupedByDay: () => Promise<void>;
  getTotalApprovedSubmissions: () => Promise<void>;
  getTotalRejectedSubmissions: () => Promise<void>;
  getTotalPendingSubmissions: () => Promise<void>;
  getTotalDraftSubmission: () => Promise<void>;
  getTotalAmountTentativeSubmissions: () => Promise<void>;
  getTotalAmountApprovedSubmissions: () => Promise<void>;
  updateSubmission: (id: string, data: any) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
}

const submissionStore = create<AuthState>((set) => ({
  submissionList: null,
  totalDraftSubmission: 0,
  submissionData: null,
  submissionListGroupedByDay: [],
  submissionTotal: 0,
  totalAmountApprovedSubmission: 0,
  totalAmountTentativeSubmission: 0,
  totalApprovedSubmissions: 0,
  totalRejectedSubmissions: 0,
  totalPendingSubmissions: 0,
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
  getSubmissionGroupedByDay: async (payload?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      const data = response.data;
      const newData = data.items.map((item) => ({
        ...item,
        createdAt: dayjs(item.createdAt).format('DD-MMMM-YYYY'),
      }));
      const groupedByDay = groupBy(newData, (item) => item.createdAt);
      const finalData = Object.entries(groupedByDay).map(([day, items]) => ({
        day,
        items: items,
      }));
      set({
        submissionListGroupedByDay: finalData,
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
  getTotalApprovedSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalApproved = res.data.items.filter(
        (item) => item.status === 'APPROVED by ALL'
      ).length;
      set({
        totalApprovedSubmissions: totalApproved,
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
  getTotalRejectedSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalRejected = res.data.items.filter((item) =>
        item.status.match(/REJECTED/i)
      ).length;
      set({
        totalRejectedSubmissions: totalRejected,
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
  getTotalPendingSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalPending = res.data.items.filter(
        (item) => item.status === 'PENDING'
      ).length;
      set({
        totalPendingSubmissions: totalPending,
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
  getTotalDraftSubmission: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalDraft = res.data.items.filter(
        (item) => item.status === 'DRAFT'
      );
      const totalDraftedSubmission = totalDraft.length;
      set({
        totalDraftSubmission: totalDraftedSubmission,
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
  getTotalAmountApprovedSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalApproved = res.data.items.filter(
        (item) => item.status === 'APPROVED by ALL'
      );
      const totalAmountApprovedSubmission = totalApproved.reduce(
        (acc, item) => acc + item.totalAmount,
        0
      );
      set({
        totalAmountApprovedSubmission: totalAmountApprovedSubmission,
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
  getTotalAmountTentativeSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalAmountTentativeSubmission = res.data.items.reduce(
        (acc, item) => acc + item.totalAmount,
        0
      );
      set({
        totalAmountTentativeSubmission: totalAmountTentativeSubmission,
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
