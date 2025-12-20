import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Card, Button, Input } from '@shared/components';
import { UserPlus, Trash2, Users, X, Save } from 'lucide-react';
import type { Person } from '@core/types/familyTree.types';

interface PersonNode {
  person: Person;
  position: [number, number, number];
  parents: string[];
  children: string[];
  spouses: string[];
}

interface PersonNodeProps {
  person: Person;
  position: [number, number, number];
  isSelected: boolean;
  onClick: () => void;
}

const PersonNode = ({ person, position, isSelected, onClick }: PersonNodeProps) => {
  const color = person.gender === 'MALE' ? '#3b82f6' : person.gender === 'FEMALE' ? '#ec4899' : '#a855f7';
  const scale = isSelected ? 1.3 : 1;

  return (
    <mesh position={position} onClick={onClick} scale={scale}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

interface RelationshipLineProps {
  start: [number, number, number];
  end: [number, number, number];
  type: 'PARENT' | 'SPOUSE';
}

const RelationshipLine = ({ start, end, type }: RelationshipLineProps) => {
  const points = new Float32Array([...start, ...end]);
  const color = type === 'PARENT' ? '#22c55e' : '#ec4899';

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[points, 3]}
          count={2}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} />
    </line>
  );
};

export const SampleTreePage = () => {
  const [nodes, setNodes] = useState<PersonNode[]>(getInitialSampleData());
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPerson, setNewPerson] = useState<Partial<Person>>({
    firstName: '',
    lastName: '',
    gender: 'MALE',
    isAlive: true,
  });

  const selectedNode = nodes.find(n => n.person.id === selectedPersonId);

  const handleAddPerson = () => {
    const id = `person-${Date.now()}`;
    const person: Person = {
      id,
      firstName: newPerson.firstName || 'New',
      lastName: newPerson.lastName || 'Person',
      gender: newPerson.gender || 'MALE',
      isAlive: newPerson.isAlive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'sample',
      updatedBy: 'sample',
    };

    const newNode: PersonNode = {
      person,
      position: [Math.random() * 6 - 3, Math.random() * 4 - 2, 0],
      parents: [],
      children: [],
      spouses: [],
    };

    setNodes([...nodes, newNode]);
    setShowAddModal(false);
    setNewPerson({ firstName: '', lastName: '', gender: 'MALE', isAlive: true });
  };

  const handleDeletePerson = (personId: string) => {
    setNodes(nodes.filter(n => n.person.id !== personId));
    if (selectedPersonId === personId) {
      setSelectedPersonId(null);
    }
  };

  const handleAddRelationship = (type: 'parent' | 'child' | 'spouse', targetId: string) => {
    if (!selectedPersonId) return;

    setNodes(nodes.map(node => {
      if (node.person.id === selectedPersonId) {
        if (type === 'parent') {
          return { ...node, parents: [...node.parents, targetId] };
        } else if (type === 'child') {
          return { ...node, children: [...node.children, targetId] };
        } else if (type === 'spouse') {
          return { ...node, spouses: [...node.spouses, targetId] };
        }
      }
      if (node.person.id === targetId) {
        if (type === 'parent') {
          return { ...node, children: [...node.children, selectedPersonId] };
        } else if (type === 'child') {
          return { ...node, parents: [...node.parents, selectedPersonId] };
        } else if (type === 'spouse') {
          return { ...node, spouses: [...node.spouses, selectedPersonId] };
        }
      }
      return node;
    }));
  };

  const handleResetTree = () => {
    setNodes(getInitialSampleData());
    setSelectedPersonId(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Interactive Sample Family Tree</h1>
          <p className="text-muted-foreground mt-2">
            Explore, add, and connect family members - all changes are local to your browser
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleResetTree}>
            Reset Tree
          </Button>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Person
          </Button>
        </div>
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

      <div className="relative h-[600px] bg-card border border-border rounded-lg overflow-hidden">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />
          <OrbitControls enableDamping dampingFactor={0.05} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />

          {nodes.map((node) => (
            <PersonNode
              key={node.person.id}
              person={node.person}
              position={node.position}
              isSelected={node.person.id === selectedPersonId}
              onClick={() => setSelectedPersonId(node.person.id)}
            />
          ))}

          {nodes.map((node) => {
            const lines: React.ReactElement[] = [];
            
            node.children.forEach((childId) => {
              const childNode = nodes.find(n => n.person.id === childId);
              if (childNode) {
                lines.push(
                  <RelationshipLine
                    key={`${node.person.id}-${childId}`}
                    start={node.position}
                    end={childNode.position}
                    type="PARENT"
                  />
                );
              }
            });

            node.spouses.forEach((spouseId) => {
              const spouseNode = nodes.find(n => n.person.id === spouseId);
              if (spouseNode && node.person.id < spouseId) {
                lines.push(
                  <RelationshipLine
                    key={`${node.person.id}-${spouseId}-spouse`}
                    start={node.position}
                    end={spouseNode.position}
                    type="SPOUSE"
                  />
                );
              }
            });

            return lines;
          })}
        </Canvas>

        {selectedNode && (
          <div className="absolute top-4 right-4 w-80 bg-card border border-border rounded-lg shadow-lg p-4 max-h-[calc(100%-2rem)] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold">
                {selectedNode.person.firstName} {selectedNode.person.lastName}
              </h3>
              <button onClick={() => setSelectedPersonId(null)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Gender:</span>
                <span className="ml-2 font-medium">{selectedNode.person.gender}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <span className="ml-2 font-medium">{selectedNode.person.isAlive ? 'Living' : 'Deceased'}</span>
              </div>
              {selectedNode.person.dateOfBirth && (
                <div>
                  <span className="text-muted-foreground">Born:</span>
                  <span className="ml-2 font-medium">{selectedNode.person.dateOfBirth}</span>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-border space-y-2">
              <h4 className="font-semibold text-sm mb-2">Add Relationship</h4>
              <select
                className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm"
                onChange={(e) => {
                  if (e.target.value) {
                    const [type, targetId] = e.target.value.split(':');
                    handleAddRelationship(type as 'parent' | 'child' | 'spouse', targetId);
                    e.target.value = '';
                  }
                }}
              >
                <option value="">Select person and relationship...</option>
                {nodes.filter(n => n.person.id !== selectedPersonId).map(n => (
                  <optgroup key={n.person.id} label={`${n.person.firstName} ${n.person.lastName}`}>
                    <option value={`parent:${n.person.id}`}>Add as Parent</option>
                    <option value={`child:${n.person.id}`}>Add as Child</option>
                    <option value={`spouse:${n.person.id}`}>Add as Spouse</option>
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-destructive"
                onClick={() => handleDeletePerson(selectedNode.person.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Person
              </Button>
            </div>
          </div>
        )}
      </div>

      <Card className="p-4 bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <Users className="h-5 w-5 text-primary mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Interactive Demo</h3>
            <p className="text-sm text-muted-foreground">
              <strong>Click</strong> nodes to view details • <strong>Drag</strong> to rotate • <strong>Scroll</strong> to zoom • 
              <strong className="text-blue-500"> Blue</strong> = Male • <strong className="text-pink-500">Pink</strong> = Female • 
              <strong className="text-green-500"> Green lines</strong> = Parent-Child • <strong className="text-pink-500">Pink lines</strong> = Spouses
            </p>
          </div>
        </div>
      </Card>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold">Add New Person</h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>

              <Input
                label="First Name"
                value={newPerson.firstName || ''}
                onChange={(e) => setNewPerson({ ...newPerson, firstName: e.target.value })}
                placeholder="John"
              />

              <Input
                label="Last Name"
                value={newPerson.lastName || ''}
                onChange={(e) => setNewPerson({ ...newPerson, lastName: e.target.value })}
                placeholder="Smith"
              />

              <div>
                <label className="text-sm font-medium">Gender</label>
                <select
                  className="w-full mt-1 px-3 py-2 bg-background border border-input rounded-md"
                  value={newPerson.gender}
                  onChange={(e) => setNewPerson({ ...newPerson, gender: e.target.value as 'MALE' | 'FEMALE' | 'OTHER' })}
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isAlive"
                  checked={newPerson.isAlive}
                  onChange={(e) => setNewPerson({ ...newPerson, isAlive: e.target.checked })}
                />
                <label htmlFor="isAlive" className="text-sm">Living</label>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleAddPerson}>
                  <Save className="h-4 w-4 mr-2" />
                  Add Person
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

function getInitialSampleData(): PersonNode[] {
  const persons: Person[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Smith',
      gender: 'MALE',
      dateOfBirth: '1950-01-15',
      isAlive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'sample',
      updatedBy: 'sample',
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
      createdBy: 'sample',
      updatedBy: 'sample',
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
      createdBy: 'sample',
      updatedBy: 'sample',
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
      createdBy: 'sample',
      updatedBy: 'sample',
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
      createdBy: 'sample',
      updatedBy: 'sample',
    },
  ];

  return [
    {
      person: persons[0],
      position: [0, 2, 0],
      parents: [],
      children: ['3'],
      spouses: ['2'],
    },
    {
      person: persons[1],
      position: [3, 2, 0],
      parents: [],
      children: ['3'],
      spouses: ['1'],
    },
    {
      person: persons[2],
      position: [1.5, 0, 0],
      parents: ['1', '2'],
      children: ['5'],
      spouses: ['4'],
    },
    {
      person: persons[3],
      position: [4.5, 0, 0],
      parents: [],
      children: ['5'],
      spouses: ['3'],
    },
    {
      person: persons[4],
      position: [3, -2, 0],
      parents: ['3', '4'],
      children: [],
      spouses: [],
    },
  ];
}
