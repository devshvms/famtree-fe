import { apiClient } from './client';
import type {
  Person,
  Relationship,
  FamilyTreeNode,
  FamilyTreeStats,
  CreatePersonRequest,
  UpdatePersonRequest,
  CreateRelationshipRequest,
} from '@core/types/familyTree.types';
import type { ApiResponse } from '@core/types/common.types';

export const familyTreeApi = {
  getAllPersons: async (): Promise<Person[]> => {
    const response = await apiClient.get<ApiResponse<Person[]>>('/persons');
    return response.data.data || [];
  },

  getPerson: async (id: string): Promise<Person> => {
    const response = await apiClient.get<ApiResponse<Person>>(`/persons/${id}`);
    if (!response.data.data) throw new Error('Person not found');
    return response.data.data;
  },

  createPerson: async (data: CreatePersonRequest): Promise<Person> => {
    const response = await apiClient.post<ApiResponse<Person>>('/persons', data);
    if (!response.data.data) throw new Error('Failed to create person');
    return response.data.data;
  },

  updatePerson: async (id: string, data: UpdatePersonRequest): Promise<Person> => {
    const response = await apiClient.put<ApiResponse<Person>>(`/persons/${id}`, data);
    if (!response.data.data) throw new Error('Failed to update person');
    return response.data.data;
  },

  deletePerson: async (id: string): Promise<void> => {
    await apiClient.delete(`/persons/${id}`);
  },

  getPersonRelationships: async (personId: string): Promise<Relationship[]> => {
    const response = await apiClient.get<ApiResponse<Relationship[]>>(`/persons/${personId}/relationships`);
    return response.data.data || [];
  },

  createRelationship: async (data: CreateRelationshipRequest): Promise<Relationship> => {
    const response = await apiClient.post<ApiResponse<Relationship>>('/relationships', data);
    if (!response.data.data) throw new Error('Failed to create relationship');
    return response.data.data;
  },

  deleteRelationship: async (id: string): Promise<void> => {
    await apiClient.delete(`/relationships/${id}`);
  },

  getFamilyTree: async (): Promise<FamilyTreeNode[]> => {
    const response = await apiClient.get<ApiResponse<FamilyTreeNode[]>>('/family-tree');
    return response.data.data || [];
  },

  getFamilyTreeStats: async (): Promise<FamilyTreeStats> => {
    const response = await apiClient.get<ApiResponse<FamilyTreeStats>>('/family-tree/stats');
    if (!response.data.data) throw new Error('Failed to fetch stats');
    return response.data.data;
  },
};
