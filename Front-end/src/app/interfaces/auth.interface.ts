export interface LoginResponse {
  success: boolean;
  message: string;
  data: AuthData;
}

export interface AuthData {
  user: User;
  token: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone_no: string;
  password: string;
  role: 'customer' | 'admin';
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}



export interface RegisterResponse {
  success: boolean;
  message: string;
  data: UserData;
}


export interface UserData {
  id: number;
  role: 'customer' | 'admin';
  name: string;
  email: string;
  phone_no: string;
  password: string;        // hashed password
  created_at: string;      // ISO date string
  updated_at: string;      // ISO date string
}
