import type { Person } from '@core/types/familyTree.types';
import { getAvatarSpec, getAgeGroupId, type AvatarSpec } from '@core/config/avatarPresets';

export interface AvatarConfig {
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  age: number;
  skinTone: string;
  hairColor: string;
}

export type { AvatarSpec };

export const calculateAge = (dateOfBirth?: string, dateOfDeath?: string): number => {
  if (!dateOfBirth) return 30;
  
  const birthDate = new Date(dateOfBirth);
  const endDate = dateOfDeath ? new Date(dateOfDeath) : new Date();
  const age = endDate.getFullYear() - birthDate.getFullYear();
  
  return Math.max(0, age);
};

export const getAvatarConfig = (person: Person): AvatarConfig => {
  const age = calculateAge(person.dateOfBirth, person.dateOfDeath);
  
  const skinTones = ['#ffd5c2', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#6b4423'];
  const skinTone = skinTones[Math.floor(Math.random() * skinTones.length)];
  
  const hairColors = ['#2c1b18', '#3d2314', '#5c4033', '#8b7355', '#b89778', '#e6e6e6'];
  const hairColor = hairColors[Math.floor(Math.random() * hairColors.length)];
  
  return {
    gender: person.gender,
    age,
    skinTone,
    hairColor,
  };
};

const hashString = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
};

const getHairColorByAge = (age: number, personId: string): string => {
  if (age < 4) {
    return '#F2F2F2';
  }
  
  if (age >= 60) {
    return '#F2F2F2';
  }
  
  const hash = hashString(personId);
  const darkColors = ['#3B2F2F', '#2c1b18', '#1a1a1a'];
  return darkColors[hash % darkColors.length];
};

export const getDetailedAvatarSpec = (person: Person): AvatarSpec => {
  const age = calculateAge(person.dateOfBirth, person.dateOfDeath);
  const ageGroupId = getAgeGroupId(age);
  
  const hash = hashString(person.id);
  
  const skinTones = ['#FFCC99', '#E0AC69', '#C68642', '#8D5524', '#6B4423'];
  const skinTone = skinTones[hash % skinTones.length];
  
  const hairColor = getHairColorByAge(age, person.id);
  
  return getAvatarSpec(ageGroupId, person.gender, skinTone, hairColor);
};

export const getAvatarScale = (age: number): number => {
  if (age < 2) return 0.3;
  if (age < 5) return 0.4;
  if (age < 10) return 0.5;
  if (age < 15) return 0.7;
  if (age < 18) return 0.85;
  return 1.0;
};

export const calculateSpouseGroupPositions = (
  spouses: Person[],
  centerPosition: [number, number, number],
  sphereRadius: number = 0.8
): Map<string, [number, number, number]> => {
  const positions = new Map<string, [number, number, number]>();
  const count = spouses.length;
  
  if (count === 0) return positions;
  
  if (count === 1) {
    positions.set(spouses[0].id, centerPosition);
    return positions;
  }
  
  if (count === 2) {
    const offset = sphereRadius;
    positions.set(spouses[0].id, [
      centerPosition[0] - offset,
      centerPosition[1],
      centerPosition[2]
    ]);
    positions.set(spouses[1].id, [
      centerPosition[0] + offset,
      centerPosition[1],
      centerPosition[2]
    ]);
    return positions;
  }
  
  const radius = sphereRadius * 0.866;
  
  if (count === 3) {
    positions.set(spouses[0].id, [
      centerPosition[0],
      centerPosition[1],
      centerPosition[2] - radius
    ]);
    positions.set(spouses[1].id, [
      centerPosition[0] - radius * 0.866,
      centerPosition[1],
      centerPosition[2] + radius * 0.5
    ]);
    positions.set(spouses[2].id, [
      centerPosition[0] + radius * 0.866,
      centerPosition[1],
      centerPosition[2] + radius * 0.5
    ]);
    return positions;
  }
  
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = sphereRadius * Math.sqrt(count - 1) * 0.5;
    positions.set(spouses[i].id, [
      centerPosition[0] + Math.cos(angle) * r,
      centerPosition[1],
      centerPosition[2] + Math.sin(angle) * r
    ]);
  }
  
  return positions;
};
