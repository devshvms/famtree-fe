import { apiClient } from './client';
import {
  LoginRequest,
  LoginResponse,
  CreateTenantRequest,
  TenantResponse,
  RegisterAdminRequest,
  UserResponse,
  FirstLoginRequest,
  FirstLoginResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  SetPasswordRequest,
  SetPasswordResponse,
} from '@core/types/auth.types';

export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  createTenant: async (data: CreateTenantRequest): Promise<TenantResponse> => {
    const response = await apiClient.post<TenantResponse>('/auth/tenants', data);
    return response.data;
  },

  registerAdmin: async (data: RegisterAdminRequest): Promise<UserResponse> => {
    const response = await apiClient.post<UserResponse>('/auth/register-admin', data);
    return response.data;
  },

  firstLogin: async (data: FirstLoginRequest): Promise<FirstLoginResponse> => {
    const response = await apiClient.post<FirstLoginResponse>('/auth/first-login', data);
    return response.data;
  },

  verifyOtp: async (data: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
    const response = await apiClient.post<VerifyOtpResponse>('/auth/verify-otp', data);
    return response.data;
  },

  resendOtp: async (email: string): Promise<FirstLoginResponse> => {
    const response = await apiClient.post<FirstLoginResponse>('/auth/resend-otp', { email });
    return response.data;
  },

  setPassword: async (data: SetPasswordRequest): Promise<SetPasswordResponse> => {
    const response = await apiClient.post<SetPasswordResponse>('/auth/set-password', data);
    return response.data;
  },

  validateToken: async (): Promise<boolean> => {
    try {
      await apiClient.get('/auth/validate');
      return true;
    } catch {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
};
