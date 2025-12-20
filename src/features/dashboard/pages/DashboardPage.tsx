import { useAuth } from '@core/context/AuthContext';
import { UserRole } from '@core/types/auth.types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@shared/components';
import { Users, TreePine, FileText, Settings, BarChart3, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user } = useAuth();
  const isTenantAdmin = user?.roles.includes(UserRole.TENANT_ADMIN);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back, {user?.username}
        </p>
      </div>

      {isTenantAdmin ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/dashboard/family-tree">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <TreePine className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Family Tree</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    View and manage your family tree in an interactive 3D graph
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/users">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>User Management</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Manage users and access controls for your family
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/profile">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Settings className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Tenant Profile</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Manage tenant information and settings
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/audit-logs">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Audit Logs</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Review activity logs and changes to your family tree
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/create">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <UserPlus className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Add Family Member</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Add new people to your family tree
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/usage">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Usage & Limits</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    View subscription details and usage statistics
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">-</div>
                  <div className="text-sm text-muted-foreground">Family Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">-</div>
                  <div className="text-sm text-muted-foreground">Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">-</div>
                  <div className="text-sm text-muted-foreground">Lineages</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">-</div>
                  <div className="text-sm text-muted-foreground">Events</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/dashboard/family-tree">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <TreePine className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Family Tree</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    View and explore your family tree
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/profile">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Settings className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>User Profile</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Manage your profile and contributions
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/create">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <UserPlus className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Add Family Member</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Contribute to your family tree
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link to="/dashboard/manage">
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Manage Trees</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    View and manage your family trees
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Your Contributions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                You haven't made any contributions yet. Start by adding family members or updating existing information.
              </p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};
