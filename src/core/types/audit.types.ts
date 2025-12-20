export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  PASSWORD_CHANGE = 'PASSWORD_CHANGE',
  ROLE_CHANGE = 'ROLE_CHANGE',
}

export enum AuditEntityType {
  PERSON = 'PERSON',
  RELATIONSHIP = 'RELATIONSHIP',
  USER = 'USER',
  TENANT = 'TENANT',
  AUTH = 'AUTH',
}

export interface AuditLog {
  id: string;
  tenantId: string;
  userId: string;
  username: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId?: string;
  entityName?: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: string;
  description: string;
}

export interface AuditLogFilter {
  userId?: string;
  action?: AuditAction;
  entityType?: AuditEntityType;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

export interface AuditLogListResponse {
  logs: AuditLog[];
  totalCount: number;
  page: number;
  pageSize: number;
}
