import { UserRole } from './auth.types';

export interface User {
  id: string;
  username: string;
  email: string;
  tenantId: string;
  roles: UserRole[];
  isActive: boolean;
  isFirstLogin: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

export interface CreateUserRequest {
  email: string;
  roles: UserRole[];
}

export interface UpdateUserRequest {
  id: string;
  email?: string;
  roles?: UserRole[];
  isActive?: boolean;
}

export interface UserListResponse {
  users: User[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
