// src/restApi/bankaccount.api.ts
import apiClient from './base.api';

export interface BankAccount {
  id: string;
  idUser: string;
  name: string;
  bankName: string;
  number: string;
  createdAt: string;
}

export interface ListBankAccountData {
  total_items: number;
  page: number;
  limit: number;
  total_pages: number;
  items: BankAccount[];
}

export interface BankAccountResponse {
  status: boolean;
  message: string;
  data: ListBankAccountData;
}

export const getBankAccounts = async (): Promise<BankAccountResponse> => {
  const response = await apiClient.get<BankAccountResponse>(
    '/api/v1/bank/show-all'
  );
  return response.data; 
};


export const createBankAccount = async (data: {
  name: string;
  bankName: string;
  number: string;
}): Promise<any> => {
  const response = await apiClient.post('/api/v1/bank/create', data);
  return response.data;
};
