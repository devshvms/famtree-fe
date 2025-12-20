export interface Person {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  dateOfBirth?: string;
  dateOfDeath?: string;
  placeOfBirth?: string;
  placeOfDeath?: string;
  biography?: string;
  profileImageUrl?: string;
  isAlive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface Relationship {
  id: string;
  personId: string;
  relatedPersonId: string;
  relationshipType: 'PARENT' | 'CHILD' | 'SPOUSE' | 'SIBLING';
  startDate?: string;
  endDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FamilyTreeNode {
  person: Person;
  parents: Person[];
  children: Person[];
  spouses: Person[];
  siblings: Person[];
  position?: [number, number, number];
  isExpanded?: boolean;
}

export interface FamilyTreeStats {
  totalMembers: number;
  totalRelationships: number;
  generations: number;
  oldestMember?: Person;
  youngestMember?: Person;
}

export interface CreatePersonRequest {
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  dateOfBirth?: string;
  dateOfDeath?: string;
  placeOfBirth?: string;
  placeOfDeath?: string;
  biography?: string;
  isAlive: boolean;
}

export interface UpdatePersonRequest extends Partial<CreatePersonRequest> {
  id: string;
}

export interface CreateRelationshipRequest {
  personId: string;
  relatedPersonId: string;
  relationshipType: 'PARENT' | 'CHILD' | 'SPOUSE' | 'SIBLING';
  startDate?: string;
  endDate?: string;
  notes?: string;
}
