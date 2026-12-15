import { Link } from 'react-router-dom';
import { GENDER_LABEL, SIZE_LABEL, SPECIES_LABEL } from '../constants';
import { formatAge } from '../format';
import type { Pet } from '../types';
import { formatCurrency } from '../utils';
import PetImage from './PetImage';
import StatusBadge from './StatusBadge';

interface PetCardProps {
  pet: Pet;
  onQuickView: (id: number) => void;
}

export default function PetCard({ pet, onQuickView }: PetCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md">
      <PetImage pet={pet} className="h-48" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">
            <Link to={`/item/${pet.id}`} className="rounded hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-dark">
              {pet.name}
            </Link>
          </h3>
          <StatusBadge status={pet.status} />
        </div>
        <p className="text-sm text-slate-700">
          {SPECIES_LABEL[pet.species]} · {pet.breed}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          <li className="chip">{formatAge(pet.ageMonths)}</li>
          <li className="chip">{GENDER_LABEL[pet.gender]}</li>
          <li className="chip">Cỡ {SIZE_LABEL[pet.size].toLowerCase()}</li>
          <li className="chip">{pet.city}</li>
        </ul>
        <p className="mt-auto text-base font-bold text-brand-dark">{pet.fee === 0 ? 'Miễn phí nhận nuôi' : formatCurrency(pet.fee)}</p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-primary flex-1" onClick={() => onQuickView(pet.id)} aria-label={`Xem nhanh ${pet.name}`}>
            Xem nhanh
          </button>
          <Link to={`/item/${pet.id}`} className="btn btn-outline flex-1" aria-label={`Chi tiết về ${pet.name}`}>
            Chi tiết
          </Link>
        </div>
      </div>
    </article>
  );
}
