import * as yup from 'yup';

export const addBankAccountSchema = yup.object({
  name: yup.string().required('Name is required'),
  bankName: yup.string().required('Bank name is required'),
  number: yup
    .string()
    .required('Bank number is required')
    .matches(/^[0-9]+$/, 'Bank number must be numeric'),
});
