import { apiClient } from './client';
import type {
  User,
  CreateUserRequest,
  UpdateUserRequest,
  UserListResponse,
  ChangePasswordRequest,
} from '@core/types/user.types';
import type { ApiResponse } from '@core/types/common.types';

export const userApi = {
  getAllUsers: async (page = 1, pageSize = 20): Promise<UserListResponse> => {
    const response = await apiClient.get<ApiResponse<UserListResponse>>('/users', {
      params: { page, pageSize },
    });
    if (!response.data.data) throw new Error('Failed to fetch users');
    return response.data.data;
  },

  getUser: async (id: string): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    if (!response.data.data) throw new Error('User not found');
    return response.data.data;
  },

  createUser: async (data: CreateUserRequest): Promise<User> => {
    const response = await apiClient.post<ApiResponse<User>>('/users', data);
    if (!response.data.data) throw new Error('Failed to create user');
    return response.data.data;
  },

  updateUser: async (id: string, data: UpdateUserRequest): Promise<User> => {
    const response = await apiClient.put<ApiResponse<User>>(`/users/${id}`, data);
    if (!response.data.data) throw new Error('Failed to update user');
    return response.data.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },

  changePassword: async (data: ChangePasswordRequest): Promise<void> => {
    await apiClient.post('/users/change-password', data);
  },

  resendWelcomeEmail: async (userId: string): Promise<void> => {
    await apiClient.post(`/users/${userId}/resend-welcome`);
  },
};
