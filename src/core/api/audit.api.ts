import { apiClient } from './client';
import type { AuditLogFilter, AuditLogListResponse } from '@core/types/audit.types';
import type { ApiResponse } from '@core/types/common.types';

export const auditApi = {
  getAuditLogs: async (filter: AuditLogFilter = {}): Promise<AuditLogListResponse> => {
    const response = await apiClient.get<ApiResponse<AuditLogListResponse>>('/audit-logs', {
      params: {
        userId: filter.userId,
        action: filter.action,
        entityType: filter.entityType,
        startDate: filter.startDate,
        endDate: filter.endDate,
        page: filter.page || 1,
        pageSize: filter.pageSize || 20,
      },
    });
    if (!response.data.data) throw new Error('Failed to fetch audit logs');
    return response.data.data;
  },
};
