export interface addUser {
  email: string;
  password: string;
  confirm_password: string;
  fullName: string;
  phoneWA: string;
  nik: string;
  divisionId: string;
}

export interface editUser {
  id?: string;
  email: string;
  password: string;
  confirm_password: string;
  fullName: string;
  phoneWA: string;
  nik: string;
  divisionId: string;
}
