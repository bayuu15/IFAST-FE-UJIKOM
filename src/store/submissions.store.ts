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
  totalSubmissions: number;
  totalApprovedSubmissions: number;
  totalRejectedSubmissions: number;
  totalPendingSubmissions: number;
  totalAmountApprovedSubmission: number;
  totalAmountTentativeSubmission: number;
  totalDraftSubmission: number;
  isLoading: boolean;
  error: string | null;
  getAllSubmission: (
    payload?: string,
    recentRole?: string | null,
    userId?: string | null
  ) => Promise<void>;
  getOneSubmission: (id: string) => Promise<void>;
  getSubmissionGroupedByDay: (
    payload?: string,
    userId?: string | null,
    recentRole?: string | null
  ) => Promise<void>;
  getSummarySubmissions: (
    payload?: string,
    recentRole?: string | null,
    userId?: string | null
  ) => Promise<void>;
  getTotalAmountSubmissions: (
    recentRole: string | null,
    userId: string | null
  ) => Promise<void>;
  updateSubmission: (id: string, data: any) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
}

const submissionStore = create<AuthState>((set) => ({
  submissionList: null,
  totalDraftSubmission: 0,
  submissionData: null,
  submissionListGroupedByDay: [],
  totalSubmissions: 0,
  totalAmountApprovedSubmission: 0,
  totalAmountTentativeSubmission: 0,
  totalApprovedSubmissions: 0,
  totalRejectedSubmissions: 0,
  totalPendingSubmissions: 0,
  isLoading: false,
  error: null,

  getAllSubmission: async (payload, recentRole, userId) => {
    set({ isLoading: true, error: null });
    try {
      const response: submissionResponse = await getAllSubmission(payload);
      const data =
        recentRole === 'ADMIN'
          ? response.data.items.filter((item) => item.status != 'DRAFT')
          : response.data.items.filter((item) => item.userId === userId);
      const finalData: submissionList = {
        ...response.data,
        items: data,
      };
      set({
        submissionList: finalData,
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

  getSubmissionGroupedByDay: async (recentRole, userId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const data = res.data;
      const newData = data.items.map((item) => ({
        ...item,
        createdAt: dayjs(item.createdAt).format('DD-MMMM-YYYY'),
      }));
      const filteredData =
        recentRole === 'ADMIN'
          ? newData.filter(
              (item) => item.status != 'DRAFT' && item.status != 'PENDING'
            )
          : newData.filter(
              (item) =>
                item.status != 'DRAFT' &&
                item.status != 'PENDING' &&
                item.userId === userId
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

  getSummarySubmissions: async (userId, recentRole) => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalSubmissions = res.data.items.filter(
        (item) => item.status != 'DRAFT' && item.status != 'PENDING'
      );
      const finalTotalSubmissions =
        recentRole === 'ADMIN'
          ? totalSubmissions.length
          : totalSubmissions.filter((item) => item.userId === userId).length;

      const filteredApprovedData = res.data.items.filter(
        (item) => item.status === 'APPROVED by ALL'
      );
      const finalFilteredApprovedData =
        recentRole === 'ADMIN'
          ? filteredApprovedData.length
          : filteredApprovedData.filter((item) => item.userId === userId)
              .length;

      const filteredPendingData = res.data.items.filter(
        (item) => item.status === 'PENDING'
      );
      const finalFilteredPendingData =
        recentRole === 'ADMIN'
          ? filteredPendingData.length
          : filteredPendingData.filter((item) => item.userId === userId).length;

      const filteredRejectedData = res.data.items.filter((item) =>
        item.status.match(/REJECTED/i)
      );
      const finalFilteredRejectedData =
        recentRole === 'ADMIN'
          ? filteredRejectedData.length
          : filteredRejectedData.filter((item) => item.userId === userId)
              .length;

      set({
        totalApprovedSubmissions: finalFilteredApprovedData,
        totalPendingSubmissions: finalFilteredPendingData,
        totalRejectedSubmissions: finalFilteredRejectedData,
        totalSubmissions: finalTotalSubmissions,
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
  getTotalAmountSubmissions: async (recentRole, userId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllSubmission();
      const totalApproved = res.data.items.filter(
        (item) => item.status === 'APPROVED by ALL'
      );
      const finalTotalApproved =
        recentRole === 'ADMIN'
          ? totalApproved
          : totalApproved.filter((item) => item.userId === userId);
      const totalAmountApprovedSubmission = finalTotalApproved.reduce(
        (acc, item) => acc + item.totalAmount,
        0
      );

      const totalTentative = res.data.items.filter(
        (item) =>
          item.status != 'APPROVED by ALL' &&
          !item.status.match(/Rejected/i) &&
          item.status != 'PENDING'
      );
      const finalTotalTentative =
        recentRole === 'ADMIN'
          ? totalTentative
          : totalTentative.filter((item) => item.userId === userId);
      const totalAmountTentativeSubmission = finalTotalTentative.reduce(
        (acc, item) => acc + item.totalAmount,
        0
      );
      set({
        totalAmountApprovedSubmission: totalAmountApprovedSubmission,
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
