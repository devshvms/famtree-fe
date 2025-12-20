import { useState, useEffect } from 'react';
import { Card, Button } from '@shared/components';
import { FamilyTreeVisualization } from '../components/FamilyTreeVisualization';
import { PersonDetailPanel } from '../components/PersonDetailPanel';
import { familyTreeApi } from '@core/api/familyTree.api';
import { TreePine, Plus, RefreshCw } from 'lucide-react';
import type { FamilyTreeNode, Person } from '@core/types/familyTree.types';

export const FamilyTreePage = () => {
  const [nodes, setNodes] = useState<FamilyTreeNode[]>([]);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const selectedPerson = nodes.find(n => n.person.id === selectedPersonId)?.person;

  const loadFamilyTree = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const treeData = await familyTreeApi.getFamilyTree();
      setNodes(treeData);
    } catch (err) {
      setError('Failed to load family tree. Using sample data.');
      setNodes(getSampleData());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFamilyTree();
  }, []);

  const handleNodeClick = (personId: string) => {
    setSelectedPersonId(personId);
  };

  const handleClosePanel = () => {
    setSelectedPersonId(null);
  };

  const handleUpdatePerson = async (person: Person) => {
    try {
      await familyTreeApi.updatePerson(person.id, person);
      await loadFamilyTree();
    } catch (err) {
      console.error('Failed to update person:', err);
    }
  };

  const handleAddRelationship = () => {
    console.log('Add relationship for:', selectedPersonId);
  };

  const handleExpand = async () => {
    if (!selectedPersonId) return;
    
    try {
      const relationships = await familyTreeApi.getPersonRelationships(selectedPersonId);
      console.log('Relationships:', relationships);
    } catch (err) {
      console.error('Failed to load relationships:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[600px]">
        <div className="text-center space-y-4">
          <RefreshCw className="h-12 w-12 text-primary animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading family tree...</p>
        </div>
      </div>
    );
  }

  if (nodes.length === 0) {
    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Family Tree</h1>
            <p className="text-muted-foreground mt-2">
              Interactive 3D visualization of your family tree
            </p>
          </div>
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Add First Member
          </Button>
        </div>

        <Card className="min-h-[600px] flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <TreePine className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">No Family Members Yet</h3>
              <p className="text-muted-foreground max-w-md">
                Start building your family tree by adding your first family member.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Family Tree</h1>
          <p className="text-muted-foreground mt-2">
            Interactive 3D visualization - Click nodes to view details
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={loadFamilyTree}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Member
          </Button>
        </div>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="relative h-[calc(100vh-200px)] bg-card border border-border rounded-lg overflow-hidden">
        <FamilyTreeVisualization
          nodes={nodes}
          selectedPersonId={selectedPersonId}
          onNodeClick={handleNodeClick}
        />
        
        {selectedPerson && (
          <PersonDetailPanel
            person={selectedPerson}
            onClose={handleClosePanel}
            onUpdate={handleUpdatePerson}
            onAddRelationship={handleAddRelationship}
            onExpand={handleExpand}
          />
        )}
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{nodes.length}</div>
            <div className="text-sm text-muted-foreground">Total Members</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">
              {nodes.filter(n => n.person.gender === 'MALE').length}
            </div>
            <div className="text-sm text-muted-foreground">Male</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-500">
              {nodes.filter(n => n.person.gender === 'FEMALE').length}
            </div>
            <div className="text-sm text-muted-foreground">Female</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {nodes.filter(n => n.person.isAlive).length}
            </div>
            <div className="text-sm text-muted-foreground">Living</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

function getSampleData(): FamilyTreeNode[] {
  const samplePersons: Person[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Smith',
      gender: 'MALE',
      dateOfBirth: '1950-01-15',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin',
      updatedBy: 'admin',
    },
    {
      id: '2',
      firstName: 'Mary',
      lastName: 'Smith',
      gender: 'FEMALE',
      dateOfBirth: '1952-03-20',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin',
      updatedBy: 'admin',
    },
    {
      id: '3',
      firstName: 'Robert',
      lastName: 'Smith',
      gender: 'MALE',
      dateOfBirth: '1975-06-10',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin',
      updatedBy: 'admin',
    },
    {
      id: '4',
      firstName: 'Sarah',
      lastName: 'Smith',
      gender: 'FEMALE',
      dateOfBirth: '1977-09-25',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin',
      updatedBy: 'admin',
    },
    {
      id: '5',
      firstName: 'Emily',
      lastName: 'Smith',
      gender: 'FEMALE',
      dateOfBirth: '2000-12-05',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin',
      updatedBy: 'admin',
    },
  ];

  return [
    {
      person: samplePersons[0],
      parents: [],
      children: [samplePersons[2]],
      spouses: [samplePersons[1]],
      siblings: [],
      position: [0, 2, 0],
    },
    {
      person: samplePersons[1],
      parents: [],
      children: [samplePersons[2]],
      spouses: [samplePersons[0]],
      siblings: [],
      position: [3, 2, 0],
    },
    {
      person: samplePersons[2],
      parents: [samplePersons[0], samplePersons[1]],
      children: [samplePersons[4]],
      spouses: [samplePersons[3]],
      siblings: [],
      position: [1.5, 0, 0],
    },
    {
      person: samplePersons[3],
      parents: [],
      children: [samplePersons[4]],
      spouses: [samplePersons[2]],
      siblings: [],
      position: [4.5, 0, 0],
    },
    {
      person: samplePersons[4],
      parents: [samplePersons[2], samplePersons[3]],
      children: [],
      spouses: [],
      siblings: [],
      position: [3, -2, 0],
    },
  ];
}
