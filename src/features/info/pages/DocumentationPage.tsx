import { Card, CardHeader, CardTitle, CardContent, Button } from '@shared/components';
import { Book, Users, TreePine, Shield, Database, Settings, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DocumentationPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Documentation</h1>
        <p className="text-xl text-muted-foreground">
          Learn how to use FamTree effectively
        </p>
        <Link to="/getting-started">
          <Button variant="primary">
            <Rocket className="h-4 w-4 mr-2" />
            New User? Start Here
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Book className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Getting Started</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">1. Create Your Tenant</h3>
            <p className="text-muted-foreground">
              Register by creating a tenant (your family group). This will be the container for all your family data.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">2. Set Up Admin Account</h3>
            <p className="text-muted-foreground">
              Create your admin account with a secure password. As an admin, you'll have full control over your family tree.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">3. Create Your First Lineage</h3>
            <p className="text-muted-foreground">
              A lineage represents a family line. Create one to start organizing your family members.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">4. Add Family Members</h3>
            <p className="text-muted-foreground">
              Start adding people to your tree with their basic information, then establish relationships between them.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>User Management</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Creating Standard Users</h3>
            <p className="text-muted-foreground">
              Tenant admins can create standard user accounts for family members. Users receive a welcome email with a PIN for first-time login.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">First-Time Login Process</h3>
            <p className="text-muted-foreground">
              New users enter their email and PIN, verify with an OTP sent to their email, then set a permanent password.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">User Roles</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li><strong>Tenant Admin:</strong> Full control over tenant, users, and data</li>
              <li><strong>Standard User:</strong> Can add/edit family members and relationships</li>
              <li><strong>Guest Viewer:</strong> Read-only access to family tree</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TreePine className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Building Your Family Tree</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Adding People</h3>
            <p className="text-muted-foreground">
              Include first name, last name, gender, date of birth, and current residence. Optional fields include maiden name, date of death, and biography.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Creating Relationships</h3>
            <p className="text-muted-foreground">
              <strong>Parent-Child:</strong> Specify relationship type (biological, adoptive, foster, guardian) and confidence score.<br/>
              <strong>Spousal:</strong> Track marriage status, dates, and partnership type.<br/>
              <strong>Friends:</strong> Document non-family relationships.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Recording Events</h3>
            <p className="text-muted-foreground">
              Create events like births, deaths, marriages, and other milestones. Link events to people, locations, and dates.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Location System</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Hierarchy</h3>
            <p className="text-muted-foreground">
              Earth → Country → State → District → Town → Village
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Using Locations</h3>
            <p className="text-muted-foreground">
              Browse pre-populated countries and create custom locations as needed. Assign locations to people as current or birth residence, and to events.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Security & Privacy</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Data Isolation</h3>
            <p className="text-muted-foreground">
              Each tenant's data is completely isolated. No cross-tenant data access is possible.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Authentication</h3>
            <p className="text-muted-foreground">
              JWT tokens with 24-hour expiry, BCrypt password hashing, and OTP-based email verification for new users.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Audit Logs</h3>
            <p className="text-muted-foreground">
              All data modifications are logged with timestamp, user, action, and changed values for accountability.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Settings className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Best Practices</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Start with yourself and work outward to parents, siblings, and children</li>
            <li>Verify information with multiple sources when possible</li>
            <li>Use confidence scores for uncertain relationships</li>
            <li>Document sources and notes in biographies</li>
            <li>Regularly backup your data (contact support for export options)</li>
            <li>Invite family members to collaborate and share knowledge</li>
            <li>Use the location hierarchy consistently for better organization</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};
