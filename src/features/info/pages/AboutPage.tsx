import { Card, CardHeader, CardTitle, CardContent, Button } from '@shared/components';
import { Users, TreePine, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">About FamTree</h1>
        <p className="text-xl text-muted-foreground">
          Preserving Your Family Legacy for Generations
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/sample-tree">
            <Button variant="primary" size="lg">
              <TreePine className="h-5 w-5 mr-2" />
              Try Interactive Demo
            </Button>
          </Link>
          <Link to="/getting-started">
            <Button variant="secondary" size="lg">
              <Rocket className="h-5 w-5 mr-2" />
              Get Started
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TreePine className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Interactive Family Trees</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Build and visualize your family tree with our intuitive 3D graph interface. 
              Easily add relationships, track lineages, and explore your family history.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Multi-Tenant Support</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Complete data isolation for each family group. Manage users, control access, 
              and collaborate with family members securely.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Secure & Private</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Your family data is protected with enterprise-grade security. Role-based access 
              control ensures only authorized users can view and edit information.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Rich Features</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Track life events, manage locations, document relationships, and maintain 
              a complete audit trail of all changes to your family tree.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            FamTree was created to help families preserve their stories and connections across generations. 
            We believe that understanding where we come from helps us understand who we are.
          </p>
          <p className="text-muted-foreground">
            Our platform combines modern technology with intuitive design to make genealogy accessible 
            to everyone, from casual family historians to serious genealogists.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
