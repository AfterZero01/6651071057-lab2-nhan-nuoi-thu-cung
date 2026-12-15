import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import type { ReactNode } from 'react';
import seedData from '../data/data.json';
import { STORAGE_KEY } from '../constants';
import type { Pet, PetInput } from '../types';
import { PetsContext } from './petsContext';
import type { Notice, PetsContextValue } from './petsContext';

const seed = seedData as Pet[];

type Action =
  | { type: 'add'; input: PetInput }
  | { type: 'update'; id: number; patch: Partial<PetInput> }
  | { type: 'delete'; id: number }
  | { type: 'reset' };

function reducer(state: Pet[], action: Action): Pet[] {
  switch (action.type) {
    case 'add': {
      const nextId = state.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      return [{ ...action.input, id: nextId, postedAt: new Date().toISOString() }, ...state];
    }
    case 'update':
      return state.map((p) => (p.id === action.id ? { ...p, ...action.patch } : p));
    case 'delete':
      return state.filter((p) => p.id !== action.id);
    case 'reset':
      return seed;
  }
}

/** Đọc dữ liệu đã lưu; nếu chưa có hoặc hỏng thì dùng data.json */
function loadInitial(): Pet[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as Pet[];
    }
  } catch {
    // localStorage bị chặn hoặc JSON hỏng → quay về dữ liệu mẫu
  }
  return seed;
}

export default function PetsProvider({ children }: { children: ReactNode }) {
  const [pets, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [notice, setNotice] = useState<Notice | null>(null);

  // Lưu cục bộ mỗi khi danh sách thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
    } catch {
      // bỏ qua: trình duyệt không cho ghi
    }
  }, [pets]);

  // Tự ẩn thông báo sau 3,5 giây
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const notify = useCallback((text: string) => setNotice({ id: Date.now(), text }), []);
  const addPet = useCallback((input: PetInput) => dispatch({ type: 'add', input }), []);
  const updatePet = useCallback((id: number, patch: Partial<PetInput>) => dispatch({ type: 'update', id, patch }), []);
  const deletePet = useCallback((id: number) => dispatch({ type: 'delete', id }), []);
  const resetData = useCallback(() => dispatch({ type: 'reset' }), []);

  const value = useMemo<PetsContextValue>(
    () => ({ pets, notice, addPet, updatePet, deletePet, resetData, notify }),
    [pets, notice, addPet, updatePet, deletePet, resetData, notify],
  );

  return <PetsContext.Provider value={value}>{children}</PetsContext.Provider>;
}
