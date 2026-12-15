import { SPECIES_LABEL } from './constants';
import type { Pet } from './types';

/** 14 → "1 tuổi 2 tháng", 8 → "8 tháng" */
export function formatAge(months: number): string {
  if (months < 12) return `${months} tháng`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest === 0 ? `${years} tuổi` : `${years} tuổi ${rest} tháng`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('vi-VN');
}

/** Văn bản thay thế cho ảnh minh họa của một bé */
export function petAlt(pet: Pet): string {
  return `Ảnh minh họa giống ${SPECIES_LABEL[pet.species].toLowerCase()} ${pet.breed} tên ${pet.name}, lông ${pet.color.toLowerCase()}`;
}
