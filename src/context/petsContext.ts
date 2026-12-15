import { createContext } from 'react';
import type { Pet, PetInput } from '../types';

export interface Notice {
  id: number;
  text: string;
}

export interface PetsContextValue {
  pets: Pet[];
  notice: Notice | null;
  addPet: (input: PetInput) => void;
  updatePet: (id: number, patch: Partial<PetInput>) => void;
  deletePet: (id: number) => void;
  resetData: () => void;
  notify: (text: string) => void;
}

export const PetsContext = createContext<PetsContextValue | null>(null);
