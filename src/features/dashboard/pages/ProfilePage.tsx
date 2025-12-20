import { useState } from 'react';
import { useAuth } from '@core/context/AuthContext';
import { Card, CardHeader, CardTitle, CardContent, Input, Button } from '@shared/components';
import { UserRole } from '@core/types/auth.types';

export const ProfilePage = () => {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const isTenantAdmin = user?.roles.includes(UserRole.TENANT_ADMIN);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          {isTenantAdmin ? 'Tenant Profile' : 'User Profile'}
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your account information
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <p className="text-muted-foreground">{user?.username}</p>
          </div>
          <div>
            <label className="text-sm font-medium">Tenant ID</label>
            <p className="text-muted-foreground">{user?.tenantId}</p>
          </div>
          <div>
            <label className="text-sm font-medium">Role</label>
            <p className="text-muted-foreground">
              {user?.roles.map(role => role.replace('ROLE_', '').replace('_', ' ')).join(', ')}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <p className="text-muted-foreground">
              {user?.isActive ? 'Active' : 'Inactive'}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Input
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              required
              helperText="Minimum 8 characters"
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit">Update Password</Button>
          </form>
        </CardContent>
      </Card>

      {!isTenantAdmin && (
        <Card>
          <CardHeader>
            <CardTitle>My Contributions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Track your contributions to the family tree here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
