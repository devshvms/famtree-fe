import { FeatureFlags } from '@core/types/common.types';

export const featureFlags: FeatureFlags = {
  pricingPage: import.meta.env.VITE_FEATURE_PRICING === 'true',
  usageLimits: import.meta.env.VITE_FEATURE_USAGE_LIMITS === 'true',
};

export const isFeatureEnabled = (feature: keyof FeatureFlags): boolean => {
  return featureFlags[feature];
};
