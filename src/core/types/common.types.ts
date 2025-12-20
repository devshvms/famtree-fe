export interface ApiError {
  message: string;
  status: number;
  timestamp: string;
  path?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
  success: boolean;
}

export type Theme = 'matrix' | 'clean';

export interface FeatureFlags {
  pricingPage: boolean;
  usageLimits: boolean;
}
