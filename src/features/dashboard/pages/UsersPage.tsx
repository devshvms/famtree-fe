import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@shared/components';
import { UserPlus, Edit2, Trash2, Mail, RefreshCw, Search, CheckCircle, XCircle } from 'lucide-react';
import { userApi } from '@core/api/user.api';
import { UserRole } from '@core/types/auth.types';
import type { User, CreateUserRequest } from '@core/types/user.types';

export const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState<CreateUserRequest>({
    email: '',
    roles: [UserRole.STANDARD_USER],
  });

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      const response = await userApi.getAllUsers();
      setUsers(response.users);
    } catch (err) {
      console.error('Failed to load users:', err);
      setUsers(getSampleUsers());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateUser = async () => {
    try {
      await userApi.createUser(newUser);
      setShowCreateModal(false);
      setNewUser({ email: '', roles: [UserRole.STANDARD_USER] });
      await loadUsers();
    } catch (err) {
      console.error('Failed to create user:', err);
    }
  };

  const handleUpdateUser = async (userId: string, updates: Partial<User>) => {
    try {
      const updateData = {
        id: userId,
        email: updates.email,
        roles: updates.roles,
        isActive: updates.isActive,
      };
      await userApi.updateUser(userId, updateData);
      await loadUsers();
      setEditingUser(null);
    } catch (err) {
      console.error('Failed to update user:', err);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await userApi.deleteUser(userId);
      await loadUsers();
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
  };

  const handleResendWelcome = async (userId: string) => {
    try {
      await userApi.resendWelcomeEmail(userId);
      alert('Welcome email sent successfully!');
    } catch (err) {
      console.error('Failed to resend welcome email:', err);
    }
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <RefreshCw className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage users and access controls for your family
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreateModal(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Users ({filteredUsers.length})</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="pl-10 pr-4 py-2 bg-background border border-input rounded-md text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="secondary" size="sm" onClick={loadUsers}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div>
                      <h3 className="font-semibold">{user.username}</h3>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    {user.isActive ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div className="flex gap-2 mt-2">
                    {user.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {role.replace('ROLE_', '').replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Created: {new Date(user.createdAt).toLocaleDateString()}
                    {user.lastLoginAt && ` • Last login: ${new Date(user.lastLoginAt).toLocaleDateString()}`}
                  </div>
                </div>
                <div className="flex gap-2">
                  {user.isFirstLogin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleResendWelcome(user.id)}
                      title="Resend welcome email"
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingUser(user)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Create New User</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                placeholder="user@example.com"
              />
              <div>
                <label className="text-sm font-medium">Role</label>
                <select
                  className="w-full mt-1 px-3 py-2 bg-background border border-input rounded-md"
                  value={newUser.roles[0]}
                  onChange={(e) => setNewUser({ ...newUser, roles: [e.target.value as UserRole] })}
                >
                  <option value={UserRole.STANDARD_USER}>Standard User</option>
                  <option value={UserRole.TENANT_ADMIN}>Tenant Admin</option>
                  <option value={UserRole.GUEST_VIEWER}>Guest Viewer</option>
                </select>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="ghost" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleCreateUser}>
                  Create User
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Edit User</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <p className="text-muted-foreground">{editingUser.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Status</label>
                <select
                  className="w-full mt-1 px-3 py-2 bg-background border border-input rounded-md"
                  value={editingUser.isActive ? 'active' : 'inactive'}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, isActive: e.target.value === 'active' })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Roles</label>
                <div className="space-y-2 mt-2">
                  {[UserRole.TENANT_ADMIN, UserRole.STANDARD_USER, UserRole.GUEST_VIEWER].map((role) => (
                    <label key={role} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingUser.roles.includes(role)}
                        onChange={(e) => {
                          const newRoles = e.target.checked
                            ? [...editingUser.roles, role]
                            : editingUser.roles.filter((r) => r !== role);
                          setEditingUser({ ...editingUser, roles: newRoles });
                        }}
                      />
                      <span className="text-sm">{role.replace('ROLE_', '').replace('_', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="ghost" onClick={() => setEditingUser(null)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleUpdateUser(editingUser.id, editingUser)}
                >
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

function getSampleUsers(): User[] {
  return [
    {
      id: '1',
      username: 'admin@example.com',
      email: 'admin@example.com',
      tenantId: 'tenant-1',
      roles: [UserRole.TENANT_ADMIN],
      isActive: true,
      isFirstLogin: false,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      lastLoginAt: '2024-12-20T10:00:00Z',
    },
    {
      id: '2',
      username: 'user1@example.com',
      email: 'user1@example.com',
      tenantId: 'tenant-1',
      roles: [UserRole.STANDARD_USER],
      isActive: true,
      isFirstLogin: false,
      createdAt: '2024-01-15T00:00:00Z',
      updatedAt: '2024-01-15T00:00:00Z',
      lastLoginAt: '2024-12-19T15:30:00Z',
    },
    {
      id: '3',
      username: 'user2@example.com',
      email: 'user2@example.com',
      tenantId: 'tenant-1',
      roles: [UserRole.STANDARD_USER],
      isActive: true,
      isFirstLogin: true,
      createdAt: '2024-12-18T00:00:00Z',
      updatedAt: '2024-12-18T00:00:00Z',
    },
  ];
}
