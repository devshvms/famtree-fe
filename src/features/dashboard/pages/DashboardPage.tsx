import { useState, useEffect } from 'react';
import { useAuth } from '@core/context/AuthContext';
import { UserRole } from '@core/types/auth.types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@shared/components';
import { Users, TreePine, FileText, Settings, BarChart3, UserPlus, Activity, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { familyTreeApi } from '@core/api/familyTree.api';
import { userApi } from '@core/api/user.api';
import { auditApi } from '@core/api/audit.api';
import type { FamilyTreeStats } from '@core/types/familyTree.types';

export const DashboardPage = () => {
  const { user } = useAuth();
  const isTenantAdmin = user?.roles.includes(UserRole.TENANT_ADMIN);
  
  const [stats, setStats] = useState<FamilyTreeStats | null>(null);
  const [userCount, setUserCount] = useState(0);
  const [recentActivityCount, setRecentActivityCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setIsLoading(true);
        
        const [treeStats, usersData, auditData] = await Promise.all([
          familyTreeApi.getFamilyTreeStats().catch(() => null),
          isTenantAdmin ? userApi.getAllUsers().catch(() => ({ users: [], totalCount: 0, page: 1, pageSize: 20 })) : Promise.resolve({ users: [], totalCount: 0, page: 1, pageSize: 20 }),
          auditApi.getAuditLogs({ pageSize: 10 }).catch(() => ({ logs: [], totalCount: 0, page: 1, pageSize: 10 })),
        ]);
        
        setStats(treeStats);
        setUserCount(usersData.totalCount);
        setRecentActivityCount(auditData.totalCount);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        setStats({
          totalMembers: 5,
          totalRelationships: 8,
          generations: 3,
        });
        setUserCount(3);
        setRecentActivityCount(12);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, [isTenantAdmin]);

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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {isLoading ? '...' : stats?.totalMembers || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Family Members</div>
                </div>
                <TreePine className="h-8 w-8 text-primary/30" />
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {isLoading ? '...' : userCount}
                  </div>
                  <div className="text-sm text-muted-foreground">Users</div>
                </div>
                <Users className="h-8 w-8 text-primary/30" />
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {isLoading ? '...' : stats?.generations || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Generations</div>
                </div>
                <TrendingUp className="h-8 w-8 text-primary/30" />
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {isLoading ? '...' : recentActivityCount}
                  </div>
                  <div className="text-sm text-muted-foreground">Activities</div>
                </div>
                <Activity className="h-8 w-8 text-primary/30" />
              </div>
            </Card>
          </div>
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

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Contributions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Track your contributions to the family tree
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-secondary rounded">
                    <span className="text-sm">Members Added</span>
                    <span className="font-semibold">{isLoading ? '...' : 0}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-secondary rounded">
                    <span className="text-sm">Updates Made</span>
                    <span className="font-semibold">{isLoading ? '...' : 0}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-secondary rounded">
                    <span className="text-sm">Relationships Created</span>
                    <span className="font-semibold">{isLoading ? '...' : 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/dashboard/family-tree" className="block">
                  <div className="p-3 border border-border rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-2">
                      <TreePine className="h-4 w-4 text-primary" />
                      <span className="font-medium">View Family Tree</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Explore your family connections in 3D
                    </p>
                  </div>
                </Link>
                <Link to="/dashboard/create" className="block">
                  <div className="p-3 border border-border rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-2">
                      <UserPlus className="h-4 w-4 text-primary" />
                      <span className="font-medium">Add Family Member</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Contribute to your family history
                    </p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};
