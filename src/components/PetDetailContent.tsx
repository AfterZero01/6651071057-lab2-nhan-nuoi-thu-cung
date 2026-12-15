import { GENDER_LABEL, SIZE_LABEL, SPECIES_LABEL } from '../constants';
import { formatAge, formatDate } from '../format';
import type { Pet } from '../types';
import { formatCurrency } from '../utils';
import PetImage from './PetImage';
import StatusBadge from './StatusBadge';

/** Nội dung chi tiết dùng chung cho modal xem nhanh và trang /item/:id */
export default function PetDetailContent({ pet }: { pet: Pet }) {
  const rows: [string, string][] = [
    ['Loài', SPECIES_LABEL[pet.species]],
    ['Giống', pet.breed],
    ['Tuổi', formatAge(pet.ageMonths)],
    ['Giới tính', GENDER_LABEL[pet.gender]],
    ['Kích cỡ', SIZE_LABEL[pet.size]],
    ['Màu lông', pet.color],
    ['Tiêm phòng', pet.vaccinated ? 'Đã tiêm' : 'Chưa tiêm'],
    ['Triệt sản', pet.neutered ? 'Đã triệt sản' : 'Chưa triệt sản'],
    ['Khu vực', pet.city],
    ['Nơi chăm sóc', pet.shelter],
    ['Ngày đăng', formatDate(pet.postedAt)],
    ['Phí nhận nuôi', pet.fee === 0 ? 'Miễn phí' : formatCurrency(pet.fee)],
  ];

  return (
    <div className="grid gap-6 tablet:grid-cols-2">
      <PetImage pet={pet} className="h-64 rounded-2xl tablet:h-full tablet:min-h-64" />
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={pet.status} />
          {pet.traits.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <p className="text-slate-800">{pet.description}</p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-slate-600">{k}</dt>
              <dd className="font-medium text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
