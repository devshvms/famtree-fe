import { Card, CardHeader, CardTitle, CardContent, Button } from '@shared/components';
import { UserPlus } from 'lucide-react';

export const UsersPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage users and access controls
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            User management interface will be available here. You'll be able to create, edit, and manage user access.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
