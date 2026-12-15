import type { Gender, Pet, Size, Species, Status } from './types';

export type AgeGroup = '' | 'baby' | 'young' | 'adult' | 'senior';
export type FeeGroup = '' | 'free' | 'under500' | 'under1000' | 'over1000';
export type SortKey = 'newest' | 'name' | 'ageAsc' | 'ageDesc' | 'feeAsc' | 'feeDesc';

export interface Filters {
  query: string;
  species: Species | '';
  gender: Gender | '';
  size: Size | '';
  status: Status | '';
  city: string;
  age: AgeGroup;
  fee: FeeGroup;
  vaccinatedOnly: boolean;
  sort: SortKey;
}

export const defaultFilters: Filters = {
  query: '',
  species: '',
  gender: '',
  size: '',
  status: '',
  city: '',
  age: '',
  fee: '',
  vaccinatedOnly: false,
  sort: 'newest',
};

export const AGE_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: 'baby', label: 'Dưới 6 tháng' },
  { value: 'young', label: '6 tháng – dưới 2 tuổi' },
  { value: 'adult', label: '2 – dưới 7 tuổi' },
  { value: 'senior', label: 'Từ 7 tuổi' },
];

export const FEE_OPTIONS: { value: FeeGroup; label: string }[] = [
  { value: 'free', label: 'Miễn phí' },
  { value: 'under500', label: 'Dưới 500.000 ₫' },
  { value: 'under1000', label: '500.000 – dưới 1.000.000 ₫' },
  { value: 'over1000', label: 'Từ 1.000.000 ₫' },
];

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'newest', label: 'Mới đăng nhất' },
  { value: 'name', label: 'Tên A → Z' },
  { value: 'ageAsc', label: 'Tuổi tăng dần' },
  { value: 'ageDesc', label: 'Tuổi giảm dần' },
  { value: 'feeAsc', label: 'Phí tăng dần' },
  { value: 'feeDesc', label: 'Phí giảm dần' },
];

export type FilterAction = { type: 'set'; patch: Partial<Filters> } | { type: 'reset' };

export function filtersReducer(state: Filters, action: FilterAction): Filters {
  switch (action.type) {
    case 'set':
      return { ...state, ...action.patch };
    case 'reset':
      return defaultFilters;
  }
}

/** Bỏ dấu tiếng Việt + chữ thường để tìm "meo" ra "Mèo", "dong nai" ra "Đồng Nai" */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function matchAge(months: number, group: AgeGroup): boolean {
  switch (group) {
    case 'baby':
      return months < 6;
    case 'young':
      return months >= 6 && months < 24;
    case 'adult':
      return months >= 24 && months < 84;
    case 'senior':
      return months >= 84;
    default:
      return true;
  }
}

function matchFee(fee: number, group: FeeGroup): boolean {
  switch (group) {
    case 'free':
      return fee === 0;
    case 'under500':
      return fee > 0 && fee < 500000;
    case 'under1000':
      return fee >= 500000 && fee < 1000000;
    case 'over1000':
      return fee >= 1000000;
    default:
      return true;
  }
}

function compare(a: Pet, b: Pet, sort: SortKey): number {
  switch (sort) {
    case 'name':
      return a.name.localeCompare(b.name, 'vi');
    case 'ageAsc':
      return a.ageMonths - b.ageMonths;
    case 'ageDesc':
      return b.ageMonths - a.ageMonths;
    case 'feeAsc':
      return a.fee - b.fee;
    case 'feeDesc':
      return b.fee - a.fee;
    case 'newest':
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime() || b.id - a.id;
  }
}

export function filterPets(pets: Pet[], f: Filters): Pet[] {
  const q = normalize(f.query.trim());
  return pets
    .filter((p) => {
      if (q) {
        const haystack = normalize(
          [p.name, p.breed, p.color, p.city, p.shelter, p.description, p.traits.join(' ')].join(' '),
        );
        if (!haystack.includes(q)) return false;
      }
      return (
        (!f.species || p.species === f.species) &&
        (!f.gender || p.gender === f.gender) &&
        (!f.size || p.size === f.size) &&
        (!f.status || p.status === f.status) &&
        (!f.city || p.city === f.city) &&
        (!f.vaccinatedOnly || p.vaccinated) &&
        matchAge(p.ageMonths, f.age) &&
        matchFee(p.fee, f.fee)
      );
    })
    .sort((a, b) => compare(a, b, f.sort));
}

/** Số bộ lọc đang bật (không tính từ khóa và sắp xếp) */
export function countActiveFilters(f: Filters): number {
  return [f.species, f.gender, f.size, f.status, f.city, f.age, f.fee].filter(Boolean).length + (f.vaccinatedOnly ? 1 : 0);
}
