import { Card, CardHeader, CardTitle, CardContent } from '@shared/components';
import { TreePine } from 'lucide-react';

export const FamilyTreePage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Family Tree</h1>
        <p className="text-muted-foreground mt-2">
          Interactive 3D visualization of your family tree
        </p>
      </div>

      <Card className="min-h-[600px]">
        <CardHeader>
          <CardTitle>3D Graph View</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-[500px]">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <TreePine className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
              <p className="text-muted-foreground max-w-md">
                The interactive 3D family tree visualization will be available here.
                You'll be able to explore relationships, add new members, and view detailed information.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
