import { useState } from 'react';
import { SPECIES_IMAGE, SPECIES_TINT, SPECIES_WIKI_TITLE } from '../constants';
import { petAlt } from '../format';
import { usePetPhoto } from '../hooks/usePetPhoto';
import type { Pet } from '../types';

/** Khung ảnh của một bé: ảnh thật theo giống, tự quay về hình minh họa nếu tải lỗi */
export default function PetImage({ pet, className = '' }: { pet: Pet; className?: string }) {
  const photo = usePetPhoto(pet.imageTitle ?? SPECIES_WIKI_TITLE[pet.species]);
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);

  const realSrc = photo.status === 'ok' && photo.src !== brokenSrc ? photo.src : null;
  const showFallback = photo.status === 'error' || (photo.status === 'ok' && realSrc === null);
  const frame = `flex items-center justify-center overflow-hidden ${SPECIES_TINT[pet.species]} ${className}`;

  if (realSrc) {
    return (
      <div className={frame}>
        <img
          src={realSrc}
          alt={petAlt(pet)}
          width={320}
          height={240}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => setBrokenSrc(realSrc)}
        />
      </div>
    );
  }

  if (showFallback) {
    return (
      <div className={frame}>
        <img src={SPECIES_IMAGE[pet.species]} alt={petAlt(pet)} width={200} height={200} loading="lazy" decoding="async" className="h-3/4 w-3/4 object-contain" />
      </div>
    );
  }

  return <div className={`${frame} animate-pulse`} aria-hidden="true" />;
}
