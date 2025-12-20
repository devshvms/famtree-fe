import { Card, CardHeader, CardTitle, CardContent } from '@shared/components';

export const AuditLogsPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Audit Logs</h1>
        <p className="text-muted-foreground mt-2">
          Review activity and changes to your family tree
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Audit log viewer will be available here. You'll be able to filter by user, action, date, and entity type.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
