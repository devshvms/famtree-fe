import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@shared/components';
import { X, Edit2, Save, UserPlus, Users } from 'lucide-react';
import type { Person } from '@core/types/familyTree.types';

interface PersonDetailPanelProps {
  person: Person;
  onClose: () => void;
  onUpdate: (person: Person) => void;
  onAddRelationship: () => void;
  onExpand: () => void;
}

export const PersonDetailPanel = ({ person, onClose, onUpdate, onAddRelationship, onExpand }: PersonDetailPanelProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPerson, setEditedPerson] = useState(person);

  const handleSave = () => {
    onUpdate(editedPerson);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedPerson(person);
    setIsEditing(false);
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-card/95 backdrop-blur-sm border-l border-border shadow-2xl overflow-y-auto z-50">
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-foreground">Person Details</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Basic Information</CardTitle>
              {!isEditing ? (
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button variant="primary" size="sm" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <>
                <Input
                  label="First Name"
                  value={editedPerson.firstName}
                  onChange={(e) => setEditedPerson({ ...editedPerson, firstName: e.target.value })}
                />
                <Input
                  label="Middle Name"
                  value={editedPerson.middleName || ''}
                  onChange={(e) => setEditedPerson({ ...editedPerson, middleName: e.target.value })}
                />
                <Input
                  label="Last Name"
                  value={editedPerson.lastName}
                  onChange={(e) => setEditedPerson({ ...editedPerson, lastName: e.target.value })}
                />
                <div>
                  <label className="text-sm font-medium text-foreground">Gender</label>
                  <select
                    className="w-full mt-1 px-3 py-2 bg-background text-foreground border border-input rounded-md"
                    value={editedPerson.gender}
                    onChange={(e) => setEditedPerson({ ...editedPerson, gender: e.target.value as 'MALE' | 'FEMALE' | 'OTHER' })}
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <Input
                  label="Date of Birth"
                  type="date"
                  value={editedPerson.dateOfBirth || ''}
                  onChange={(e) => setEditedPerson({ ...editedPerson, dateOfBirth: e.target.value })}
                />
                <Input
                  label="Place of Birth"
                  value={editedPerson.placeOfBirth || ''}
                  onChange={(e) => setEditedPerson({ ...editedPerson, placeOfBirth: e.target.value })}
                />
                {!editedPerson.isAlive && (
                  <>
                    <Input
                      label="Date of Death"
                      type="date"
                      value={editedPerson.dateOfDeath || ''}
                      onChange={(e) => setEditedPerson({ ...editedPerson, dateOfDeath: e.target.value })}
                    />
                    <Input
                      label="Place of Death"
                      value={editedPerson.placeOfDeath || ''}
                      onChange={(e) => setEditedPerson({ ...editedPerson, placeOfDeath: e.target.value })}
                    />
                  </>
                )}
              </>
            ) : (
              <>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <p className="text-lg text-foreground">
                    {person.firstName} {person.middleName} {person.lastName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Gender</label>
                  <p className="text-foreground">{person.gender}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                  <p className="text-foreground">{person.dateOfBirth || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Place of Birth</label>
                  <p className="text-foreground">{person.placeOfBirth || 'Not specified'}</p>
                </div>
                {!person.isAlive && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Date of Death</label>
                      <p className="text-foreground">{person.dateOfDeath || 'Not specified'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Place of Death</label>
                      <p className="text-foreground">{person.placeOfDeath || 'Not specified'}</p>
                    </div>
                  </>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <p className="text-foreground">{person.isAlive ? 'Alive' : 'Deceased'}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {person.biography && (
          <Card>
            <CardHeader>
              <CardTitle>Biography</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{person.biography}</p>
            </CardContent>
          </Card>
        )}

        <div className="space-y-2">
          <Button variant="primary" className="w-full" onClick={onAddRelationship}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Relationship
          </Button>
          <Button variant="secondary" className="w-full" onClick={onExpand}>
            <Users className="h-4 w-4 mr-2" />
            Expand Relationships
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Metadata</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div>
              <label className="text-muted-foreground">Created By</label>
              <p className="text-foreground">{person.createdBy}</p>
            </div>
            <div>
              <label className="text-muted-foreground">Created At</label>
              <p className="text-foreground">{new Date(person.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <label className="text-muted-foreground">Last Updated</label>
              <p className="text-foreground">{new Date(person.updatedAt).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
