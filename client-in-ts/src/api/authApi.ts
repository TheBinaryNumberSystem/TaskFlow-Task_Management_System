import axiosClient from './axiosClient';
import type {
  AuthResponse,
  CurrentUserResponse,
  EmployeeVerificationResponse,
} from '../types/api';
import type { UserRole } from '../types/user';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  role?: UserRole;
}

let rawAuthUrl =
  (import.meta.env.VITE_AUTH_API_URL as string | undefined) ||
  'http://localhost:5001/api/auth';
rawAuthUrl = rawAuthUrl.trim().replace(/\/+$/, '');
if (!rawAuthUrl.endsWith('/api/auth') && !rawAuthUrl.endsWith('/auth')) {
  rawAuthUrl = `${rawAuthUrl}/api/auth`;
}
const AUTH_URL = rawAuthUrl;

export const authApi = {
  // Register a new user
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
      `${AUTH_URL}/register`,
      userData
    );
    return response.data;
  },

  // Login existing user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
      `${AUTH_URL}/login`,
      credentials
    );
    return response.data;
  },

  // Fetch current user profile via JWT
  getMe: async (): Promise<CurrentUserResponse> => {
    const response = await axiosClient.get<CurrentUserResponse>(`${AUTH_URL}/me`);
    return response.data;
  },

  // Verify employee email (Managers only)
  verifyEmployee: async (email: string): Promise<EmployeeVerificationResponse> => {
    const response = await axiosClient.get<EmployeeVerificationResponse>(
      `${AUTH_URL}/verify-employee/${encodeURIComponent(email)}`
    );
    return response.data;
  },
};

export default authApi;
