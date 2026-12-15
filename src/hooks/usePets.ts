import { useContext } from 'react';
import { PetsContext } from '../context/petsContext';
import type { PetsContextValue } from '../context/petsContext';

export function usePets(): PetsContextValue {
  const ctx = useContext(PetsContext);
  if (!ctx) throw new Error('usePets phải được dùng bên trong <PetsProvider>');
  return ctx;
}
