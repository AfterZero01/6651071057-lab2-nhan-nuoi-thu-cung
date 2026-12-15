import { useEffect, useState } from 'react';
import { fetchPhoto, getCachedPhoto } from '../photos';

export type PhotoState = { status: 'loading' } | { status: 'ok'; src: string } | { status: 'error' };

/** Lấy ảnh thật theo tên bài Wikipedia; 'error' nghĩa là nên dùng ảnh minh họa dự phòng */
export function usePetPhoto(title: string): PhotoState {
  const [state, setState] = useState<{ title: string; result: PhotoState } | null>(null);

  useEffect(() => {
    if (getCachedPhoto(title)) return;
    let cancelled = false;
    fetchPhoto(title).then((src) => {
      if (!cancelled) setState({ title, result: src ? { status: 'ok', src } : { status: 'error' } });
    });
    return () => {
      cancelled = true;
    };
  }, [title]);

  const cached = getCachedPhoto(title);
  if (cached) return { status: 'ok', src: cached };
  if (state && state.title === title) return state.result;
  return { status: 'loading' };
}
