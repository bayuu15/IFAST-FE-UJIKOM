import { addSubmission } from '@/type/submission';
import apiClient from './base.api';
import {
  createSubmission,
  getOneSubmissionResponse,
  submissionResponse,
  submissionResponseOneData,
  submissionType,
} from './utils/submission';

export const getAllSubmission = async (
  payload?: string
): Promise<submissionResponse> => {
  const response = await apiClient.get<submissionResponse>(
    `/api/v1/submission/show-all?${payload}`
  );
  return response.data;
};

export const createSubmissions = async (
  data: createSubmission
): Promise<submissionResponseOneData> => {
  const response = await apiClient.post<submissionResponseOneData>(
    `/api/v1/submission/create`,
    data
  );
  return response.data;
};

export const getOneSubmissions = async (
  id: string | undefined
): Promise<getOneSubmissionResponse> => {
  const response = await apiClient.get<getOneSubmissionResponse>(
    `/api/v1/submission/show-one/${id}`
  );
  return response.data;
};

export const editSubmissions = async (
  id: string | undefined,
  data: addSubmission
): Promise<addSubmission> => {
  const response = await apiClient.put<addSubmission>(
    `/api/v1/submission/update/${id}`,
    data
  );
  return response.data;
};

export const submitSubmissions = async (
  id: string | undefined,
  data: submissionType
): Promise<addSubmission> => {
  const response = await apiClient.put<submissionType>(
    `/api/v1/submission/update/${id}`,
    data
  );
  return response.data;
};
export const approveSubmissions = async (
  id: string,
  status: 'APPROVED' | 'REJECTED'
) => {
  return await apiClient.put(`/api/v1/approval/${id}`, {
    status,
  });
};
export const deleteSubmissions = async (id: string | undefined) => {
  await apiClient.delete(`/api/v1/submission/delete/${id}`);
};
