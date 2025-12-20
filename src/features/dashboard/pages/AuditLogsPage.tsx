import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@shared/components';
import { Filter, RefreshCw, Download, Calendar, User, Activity } from 'lucide-react';
import { auditApi } from '@core/api/audit.api';
import { AuditAction, AuditEntityType, type AuditLog, type AuditLogFilter } from '@core/types/audit.types';

export const AuditLogsPage = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState<AuditLogFilter>({
    page: 1,
    pageSize: 20,
  });

  const loadAuditLogs = async () => {
    try {
      setIsLoading(true);
      const response = await auditApi.getAuditLogs({ ...filters, page: currentPage });
      setLogs(response.logs);
      setTotalCount(response.totalCount);
    } catch (err) {
      console.error('Failed to load audit logs:', err);
      setLogs(getSampleLogs());
      setTotalCount(getSampleLogs().length);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAuditLogs();
  }, [currentPage, filters]);

  const handleFilterChange = (key: keyof AuditLogFilter, value: any) => {
    setFilters({ ...filters, [key]: value });
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({ page: 1, pageSize: 20 });
    setCurrentPage(1);
  };

  const handleExport = () => {
    const csv = [
      ['Timestamp', 'User', 'Action', 'Entity Type', 'Entity Name', 'Description'].join(','),
      ...logs.map(log => [
        new Date(log.timestamp).toLocaleString(),
        log.username,
        log.action,
        log.entityType,
        log.entityName || '',
        log.description,
      ].join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString()}.csv`;
    a.click();
  };

  const getActionColor = (action: AuditAction) => {
    switch (action) {
      case AuditAction.CREATE:
        return 'text-green-500';
      case AuditAction.UPDATE:
        return 'text-blue-500';
      case AuditAction.DELETE:
        return 'text-red-500';
      case AuditAction.LOGIN:
        return 'text-purple-500';
      default:
        return 'text-muted-foreground';
    }
  };

  const getEntityIcon = (entityType: AuditEntityType) => {
    switch (entityType) {
      case AuditEntityType.USER:
        return <User className="h-4 w-4" />;
      case AuditEntityType.PERSON:
        return <User className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <RefreshCw className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  const totalPages = Math.ceil(totalCount / (filters.pageSize || 20));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Audit Logs</h1>
          <p className="text-muted-foreground mt-2">
            Review activity and changes made by users
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button variant="secondary" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="secondary" onClick={loadAuditLogs}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium">Action</label>
                <select
                  className="w-full mt-1 px-3 py-2 bg-background border border-input rounded-md"
                  value={filters.action || ''}
                  onChange={(e) => handleFilterChange('action', e.target.value || undefined)}
                >
                  <option value="">All Actions</option>
                  {Object.values(AuditAction).map((action) => (
                    <option key={action} value={action}>
                      {action}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Entity Type</label>
                <select
                  className="w-full mt-1 px-3 py-2 bg-background border border-input rounded-md"
                  value={filters.entityType || ''}
                  onChange={(e) => handleFilterChange('entityType', e.target.value || undefined)}
                >
                  <option value="">All Types</option>
                  {Object.values(AuditEntityType).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Start Date</label>
                <Input
                  type="date"
                  value={filters.startDate || ''}
                  onChange={(e) => handleFilterChange('startDate', e.target.value || undefined)}
                />
              </div>
              <div>
                <label className="text-sm font-medium">End Date</label>
                <Input
                  type="date"
                  value={filters.endDate || ''}
                  onChange={(e) => handleFilterChange('endDate', e.target.value || undefined)}
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <Button variant="ghost" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Activity Log ({totalCount} entries)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
              >
                <div className="mt-1">{getEntityIcon(log.entityType)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-semibold ${getActionColor(log.action)}`}>
                      {log.action}
                    </span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm font-medium">{log.entityType}</span>
                    {log.entityName && (
                      <>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm">{log.entityName}</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{log.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {log.username}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                    {log.ipAddress && <span>IP: {log.ipAddress}</span>}
                  </div>
                  {log.changes && Object.keys(log.changes).length > 0 && (
                    <details className="mt-2">
                      <summary className="text-xs text-primary cursor-pointer">View Changes</summary>
                      <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
                        {JSON.stringify(log.changes, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <Button
                variant="ghost"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="ghost"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

function getSampleLogs(): AuditLog[] {
  return [
    {
      id: '1',
      tenantId: 'tenant-1',
      userId: 'user-1',
      username: 'admin@example.com',
      action: AuditAction.CREATE,
      entityType: AuditEntityType.PERSON,
      entityId: 'person-1',
      entityName: 'John Smith',
      description: 'Created new family member: John Smith',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      ipAddress: '192.168.1.1',
      changes: {
        firstName: 'John',
        lastName: 'Smith',
        gender: 'MALE',
      },
    },
    {
      id: '2',
      tenantId: 'tenant-1',
      userId: 'user-2',
      username: 'user1@example.com',
      action: AuditAction.UPDATE,
      entityType: AuditEntityType.PERSON,
      entityId: 'person-2',
      entityName: 'Mary Smith',
      description: 'Updated family member: Mary Smith',
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      ipAddress: '192.168.1.2',
      changes: {
        dateOfBirth: '1952-03-20',
      },
    },
    {
      id: '3',
      tenantId: 'tenant-1',
      userId: 'user-1',
      username: 'admin@example.com',
      action: AuditAction.CREATE,
      entityType: AuditEntityType.USER,
      entityId: 'user-3',
      entityName: 'user2@example.com',
      description: 'Created new user account',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      ipAddress: '192.168.1.1',
    },
    {
      id: '4',
      tenantId: 'tenant-1',
      userId: 'user-2',
      username: 'user1@example.com',
      action: AuditAction.LOGIN,
      entityType: AuditEntityType.AUTH,
      description: 'User logged in successfully',
      timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      ipAddress: '192.168.1.2',
    },
    {
      id: '5',
      tenantId: 'tenant-1',
      userId: 'user-1',
      username: 'admin@example.com',
      action: AuditAction.DELETE,
      entityType: AuditEntityType.RELATIONSHIP,
      entityId: 'rel-1',
      description: 'Deleted relationship between persons',
      timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      ipAddress: '192.168.1.1',
    },
  ];
}
