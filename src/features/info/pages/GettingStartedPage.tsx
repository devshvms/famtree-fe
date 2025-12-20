import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '@shared/components';
import { 
  CheckCircle, 
  Circle, 
  ChevronRight, 
  UserPlus, 
  Users, 
  TreePine, 
  Eye, 
  Edit, 
  Link as LinkIcon,
  Play,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface TutorialStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export const GettingStartedPage = () => {
  const [expandedSection, setExpandedSection] = useState<string>('overview');
  const [tutorialSteps, setTutorialSteps] = useState<TutorialStep[]>([
    { id: '1', title: 'Create your account', description: 'Sign up and verify your email', completed: true },
    { id: '2', title: 'Add your first family member', description: 'Start building your family tree', completed: false },
    { id: '3', title: 'Add relationships', description: 'Connect family members together', completed: false },
    { id: '4', title: 'Explore the 3D visualization', description: 'View your family tree in 3D', completed: false },
    { id: '5', title: 'Invite family members', description: 'Collaborate with your family', completed: false },
  ]);

  const toggleStep = (stepId: string) => {
    setTutorialSteps(steps =>
      steps.map(step =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const completedCount = tutorialSteps.filter(s => s.completed).length;
  const progressPercentage = (completedCount / tutorialSteps.length) * 100;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Getting Started with FamTree</h1>
        <p className="text-xl text-muted-foreground">
          Welcome! Let's help you build your family tree in just a few steps.
        </p>
        <Link to="/sample-tree">
          <Button variant="primary" size="lg">
            <Play className="h-5 w-5 mr-2" />
            Try Interactive Demo First
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {completedCount} of {tutorialSteps.length} steps completed
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="space-y-2">
              {tutorialSteps.map((step) => (
                <div
                  key={step.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/5 cursor-pointer transition-colors"
                  onClick={() => toggleStep(step.id)}
                >
                  {step.completed ? (
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className={`font-medium ${step.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {step.title}
                    </div>
                    <div className="text-sm text-muted-foreground">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Step-by-Step Tutorials</h2>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'overview' ? '' : 'overview')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>Overview: Understanding FamTree</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'overview' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'overview' && (
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                FamTree is a collaborative family tree management system that helps you:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Build and visualize your family tree in interactive 3D</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Collaborate with family members to maintain accurate records</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Track relationships, locations, and important dates</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Preserve your family history for future generations</span>
                </li>
              </ul>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-4">
                <p className="text-sm">
                  <strong>Tip:</strong> Start with yourself or the oldest known ancestor, then work your way through the generations.
                </p>
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'add-member' ? '' : 'add-member')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <UserPlus className="h-5 w-5 text-blue-500" />
                  </div>
                  <CardTitle>Tutorial 1: Adding Your First Family Member</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'add-member' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'add-member' && (
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Navigate to the Dashboard</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      After logging in, you'll land on your dashboard. Click on "Create Family Tree" or "Add Member" button.
                    </p>
                    <Link to="/dashboard">
                      <Button variant="secondary" size="sm">
                        <Play className="h-4 w-4 mr-2" />
                        Go to Dashboard
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Fill in Basic Information</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Enter the person's details:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• <strong>First Name</strong> and <strong>Last Name</strong> (required)</li>
                      <li>• <strong>Gender</strong>: Male, Female, or Other</li>
                      <li>• <strong>Date of Birth</strong> (optional but recommended)</li>
                      <li>• <strong>Place of Birth</strong> (city, country)</li>
                      <li>• <strong>Living Status</strong>: Check if the person is alive</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Add Additional Details (Optional)</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      You can also add:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Middle name or nickname</li>
                      <li>• Date and place of death (if applicable)</li>
                      <li>• Current residence</li>
                      <li>• Biography or life story</li>
                      <li>• Occupation and achievements</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Save the Person</h4>
                    <p className="text-sm text-muted-foreground">
                      Click the "Save" or "Create Person" button. Your first family member is now added to the tree!
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
                <p className="text-sm">
                  <strong>Pro Tip:</strong> Start with yourself or the family patriarch/matriarch. This makes it easier to build relationships outward.
                </p>
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'relationships' ? '' : 'relationships')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <LinkIcon className="h-5 w-5 text-green-500" />
                  </div>
                  <CardTitle>Tutorial 2: Creating Relationships</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'relationships' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'relationships' && (
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Understanding Relationship Types</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      FamTree supports several relationship types:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• <strong>Parent-Child</strong>: Links parents to their children</li>
                      <li>• <strong>Spouse</strong>: Connects married or partnered individuals</li>
                      <li>• <strong>Sibling</strong>: Automatically created when children share parents</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Adding a Parent-Child Relationship</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      To connect a parent to a child:
                    </p>
                    <ol className="text-sm text-muted-foreground space-y-2 ml-4">
                      <li>1. Go to the Family Tree visualization page</li>
                      <li>2. Click on a person's node (sphere) in the 3D view</li>
                      <li>3. In the side panel, click "Add Relationship"</li>
                      <li>4. Select "Parent" or "Child" relationship type</li>
                      <li>5. Choose the person from the list or create a new one</li>
                      <li>6. Save the relationship</li>
                    </ol>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Adding a Spouse Relationship</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      To connect spouses or partners:
                    </p>
                    <ol className="text-sm text-muted-foreground space-y-2 ml-4">
                      <li>1. Click on one spouse's node in the tree</li>
                      <li>2. Select "Add Relationship" → "Spouse"</li>
                      <li>3. Choose or create the partner</li>
                      <li>4. Optionally add marriage date and location</li>
                    </ol>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Building Multiple Generations</h4>
                    <p className="text-sm text-muted-foreground">
                      Continue adding people and relationships to build your family tree across generations. The 3D visualization will automatically update to show the connections.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                <p className="text-sm">
                  <strong>Best Practice:</strong> Add both parents before adding children. This ensures proper family structure and makes the tree easier to navigate.
                </p>
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'visualize' ? '' : 'visualize')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <TreePine className="h-5 w-5 text-purple-500" />
                  </div>
                  <CardTitle>Tutorial 3: Exploring the 3D Visualization</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'visualize' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'visualize' && (
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Navigate to the Tree View</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Try our interactive demo to see the 3D visualization in action, or access your own tree from the dashboard.
                    </p>
                    <div className="flex gap-2">
                      <Link to="/sample-tree">
                        <Button variant="primary" size="sm">
                          <Play className="h-4 w-4 mr-2" />
                          Try Demo
                        </Button>
                      </Link>
                      <Link to="/dashboard/family-tree">
                        <Button variant="secondary" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          My Tree
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Understanding the Visualization</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      The 3D tree uses visual cues to represent your family:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                      <li>• <strong>Transparent Spheres</strong>: Each person is shown as a 3D avatar inside a glass-like sphere</li>
                      <li>• <strong>3D Avatars</strong>: Human-like figures with gender and age-appropriate appearance</li>
                      <li>• <strong>Names & Ages</strong>: Displayed below each avatar for easy identification</li>
                      <li>• <strong>Spouse Groups</strong>: Spouses positioned together (touching spheres) without connecting lines</li>
                      <li>• <strong>Green Lines</strong>: Connect parents to children across generations</li>
                      <li>• <strong>Interactive</strong>: Hover to highlight, click to select and view details</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Interacting with the Tree</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      You can interact with the 3D tree in several ways:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                      <li>• <strong>Click & Drag</strong>: Rotate the tree to view from different angles</li>
                      <li>• <strong>Scroll/Pinch</strong>: Zoom in and out</li>
                      <li>• <strong>Right-Click & Drag</strong>: Pan the view</li>
                      <li>• <strong>Click a Node</strong>: Select a person to view details</li>
                      <li>• <strong>Hover</strong>: Nodes highlight and scale up</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Viewing Person Details</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      When you click on a node:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• A side panel opens with full person details</li>
                      <li>• You can edit information directly</li>
                      <li>• Add new relationships from the panel</li>
                      <li>• Expand to see more connected relatives</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    5
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Try the Sample Data</h4>
                    <p className="text-sm text-muted-foreground">
                      If you haven't added any family members yet, the visualization will show a sample 5-person family tree spanning 3 generations. This helps you understand how the tree works before adding your own data.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-purple-500/5 border border-purple-500/20 rounded-lg p-4">
                <p className="text-sm">
                  <strong>Tip:</strong> Use the statistics cards below the tree to see quick facts about your family: total members, gender distribution, and living members.
                </p>
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'collaborate' ? '' : 'collaborate')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <Users className="h-5 w-5 text-orange-500" />
                  </div>
                  <CardTitle>Tutorial 4: Inviting Family Members</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'collaborate' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'collaborate' && (
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Access User Management (Admin Only)</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      If you're a Tenant Admin, navigate to the "User Management" page from your dashboard.
                    </p>
                    <Link to="/dashboard/users">
                      <Button variant="secondary" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        Manage Users
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Invite a New User</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Click "Add User" and enter:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Email address of the family member</li>
                      <li>• Select their role (Standard User or Guest Viewer)</li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-2">
                      They'll receive a welcome email with login instructions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">User Roles Explained</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                      <li>• <strong>Tenant Admin</strong>: Full access, can manage users and settings</li>
                      <li>• <strong>Standard User</strong>: Can add/edit family members and relationships</li>
                      <li>• <strong>Guest Viewer</strong>: Read-only access to view the family tree</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Track Contributions</h4>
                    <p className="text-sm text-muted-foreground">
                      All changes are tracked in the Audit Logs. You can see who added or modified information, helping maintain accuracy and accountability.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-4">
                <p className="text-sm">
                  <strong>Collaboration Tip:</strong> Assign different family branches to different users. This distributes the work and ensures everyone can contribute their knowledge.
                </p>
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <div
            className="cursor-pointer hover:bg-accent/5 transition-colors"
            onClick={() => setExpandedSection(expandedSection === 'tips' ? '' : 'tips')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/10 rounded-lg">
                    <Edit className="h-5 w-5 text-yellow-500" />
                  </div>
                  <CardTitle>Best Practices & Tips</CardTitle>
                </div>
                <ChevronRight
                  className={`h-5 w-5 transition-transform ${
                    expandedSection === 'tips' ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </CardHeader>
          </div>
          {expandedSection === 'tips' && (
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Start with What You Know</h4>
                  <p className="text-sm text-muted-foreground">
                    Begin with yourself or close relatives. Add details you're certain about, then expand gradually.
                  </p>
                </div>

                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Document Sources</h4>
                  <p className="text-sm text-muted-foreground">
                    Use the biography field to note where information came from (birth certificates, family stories, etc.).
                  </p>
                </div>

                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Regular Updates</h4>
                  <p className="text-sm text-muted-foreground">
                    Keep the tree current by updating living status, adding new births, and recording important events.
                  </p>
                </div>

                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Verify Information</h4>
                  <p className="text-sm text-muted-foreground">
                    Cross-reference facts with multiple family members before adding them to the tree.
                  </p>
                </div>

                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Use Consistent Naming</h4>
                  <p className="text-sm text-muted-foreground">
                    Decide on a naming convention (e.g., maiden names for women) and stick to it throughout the tree.
                  </p>
                </div>

                <div className="p-3 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold mb-1">✓ Explore the Audit Logs</h4>
                  <p className="text-sm text-muted-foreground">
                    Review the audit logs regularly to see contributions from family members and track changes.
                  </p>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold">Ready to Build Your Family Tree?</h3>
            <p className="text-muted-foreground">
              Try the interactive demo first, or sign up to start building your own tree.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link to="/sample-tree">
                <Button variant="primary" size="lg">
                  <Play className="h-5 w-5 mr-2" />
                  Try Interactive Demo
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="secondary">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Sign Up Free
                </Button>
              </Link>
              <Link to="/documentation">
                <Button variant="ghost">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Full Documentation
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
