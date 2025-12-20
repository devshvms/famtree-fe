export enum UserRole {
  TENANT_ADMIN = 'ROLE_TENANT_ADMIN',
  STANDARD_USER = 'ROLE_STANDARD_USER',
  GUEST_VIEWER = 'ROLE_GUEST_VIEWER',
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  tenantId: string;
  userId: string;
  roles: UserRole[];
}

export interface CreateTenantRequest {
  name: string;
}

export interface TenantResponse {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}

export interface RegisterAdminRequest {
  username: string;
  password: string;
  tenantId: string;
}

export interface UserResponse {
  id: string;
  username: string;
  roles: UserRole[];
  isActive: boolean;
  emailVerified: boolean;
  firstTimeLogin: boolean;
  tenantId: string;
}

export interface FirstLoginRequest {
  email: string;
  pin: string;
}

export interface FirstLoginResponse {
  message: string;
  email: string;
  expiresIn: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  message: string;
  email: string;
}

export interface SetPasswordRequest {
  email: string;
  newPassword: string;
}

export interface SetPasswordResponse {
  message: string;
  email: string;
}

export interface AuthState {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
