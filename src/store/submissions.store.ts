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
import { AxiosError } from 'axios';
import { addSubmission } from '@/type/submission';

interface AuthState {
  role: string | null;
  userId: string | null;
  setRole: (role: string) => void;
  setUserId: (userId: string) => void;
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
  getAllSubmission: (payload?: string) => Promise<void>;
  getOneSubmission: (id: string | undefined) => Promise<void>;
  getSubmissionGroupedByDay: (payload?: string) => Promise<void>;
  getSummarySubmissions: (payload?: string) => Promise<void>;
  getTotalAmountSubmissions: () => Promise<void>;
  updateSubmission: (
    id: string | undefined,
    data: addSubmission
  ) => Promise<void>;
  createSubmission: (data: createSubmission) => Promise<void>;
}

const submissionStore = create<AuthState>((set, get) => ({
  role: '',
  userId: '',
  setRole: (role: string) => set({ role }),
  setUserId: (userId: string) => set({ userId }),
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

  getAllSubmission: async (payload) => {
    set({ isLoading: true, error: null });
    const { role, userId } = get();

    try {
      const response: submissionResponse = await getAllSubmission(payload);
      const data =
        role === 'ADMIN'
          ? response.data.items.filter((item) => item.status !== 'DRAFT')
          : response.data.items.filter(
              (item) =>
                item.userId === userId ||
                item.approval.some((appr) => appr.approverId === userId)
            );
      const finalData: submissionList = {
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

  getSummarySubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const { role, userId } = get();
      const res = await getAllSubmission();
      const filteredData = res.data.items.filter((item) =>
        role === 'ADMIN' ? item.status !== 'DRAFT' : item.userId === userId
      );
      const finalFilteredApprovedData = filteredData.filter(
        (item) => item.status === 'APPROVED by ALL'
      ).length;
      const finalFilteredRejectedData = filteredData.filter((item) =>
        item.status.match(/REJECTED/i)
      ).length;
      const finalFilteredPendingData = filteredData.filter(
        (item) => item.status === 'PENDING'
      ).length;
      const finalTotalSubmissions = filteredData.length;

      set({
        totalApprovedSubmissions: finalFilteredApprovedData,
        totalPendingSubmissions: finalFilteredPendingData,
        totalRejectedSubmissions: finalFilteredRejectedData,
        totalSubmissions: finalTotalSubmissions,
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
  getTotalAmountSubmissions: async () => {
    set({ isLoading: true, error: null });
    const { role, userId } = get();
    try {
      const res = await getAllSubmission();
      const totalApproved = res.data.items.filter(
        (item) => item.status === 'APPROVED by ALL'
      );
      const finalTotalApproved =
        role === 'ADMIN'
          ? totalApproved
          : totalApproved.filter((item) => item.userId === userId);
      const totalAmountApprovedSubmission = finalTotalApproved.reduce(
        (acc, item) => acc + item.totalAmount,
        0
      );

      const totalTentative = res.data.items.filter(
        (item) =>
          item.status != 'APPROVED by ALL' && !item.status.match(/Rejected/i)
      );
      const finalTotalTentative =
        role === 'ADMIN'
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

  getOneSubmission: async (id: string | undefined) => {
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
  updateSubmission: async (id: string | undefined, data: addSubmission) => {
    set({ isLoading: true, error: null });
    try {
      await editSubmissions(id, data);

      set({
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
  createSubmission: async (data: createSubmission) => {
    set({ isLoading: true, error: null });
    try {
      const response = await createSubmissions(data);
      const id = response.data.items.filter(
        (item) => item.id === data.projectId
      );
      window.location.href = `${listed.submissionDetail}?id=${id}`;

      set({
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
