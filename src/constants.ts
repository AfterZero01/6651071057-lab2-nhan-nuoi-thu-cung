import dogImg from './assets/dog.svg';
import catImg from './assets/cat.svg';
import rabbitImg from './assets/rabbit.svg';
import hamsterImg from './assets/hamster.svg';
import birdImg from './assets/bird.svg';
import type { Gender, Size, Species, Status } from './types';

export const SPECIES_LABEL: Record<Species, string> = {
  dog: 'Chó',
  cat: 'Mèo',
  rabbit: 'Thỏ',
  hamster: 'Hamster',
  bird: 'Chim',
};

export const SPECIES_IMAGE: Record<Species, string> = {
  dog: dogImg,
  cat: catImg,
  rabbit: rabbitImg,
  hamster: hamsterImg,
  bird: birdImg,
};

/** Bài Wikipedia mặc định theo loài (dùng cho bé mới thêm chưa có imageTitle) */
export const SPECIES_WIKI_TITLE: Record<Species, string> = {
  dog: 'Dog',
  cat: 'Cat',
  rabbit: 'Rabbit',
  hamster: 'Hamster',
  bird: 'Bird',
};

/** Màu nền nhạt theo loài (class Tailwind viết đầy đủ để không bị purge) */
export const SPECIES_TINT: Record<Species, string> = {
  dog: 'bg-amber-100',
  cat: 'bg-orange-100',
  rabbit: 'bg-pink-100',
  hamster: 'bg-yellow-100',
  bird: 'bg-sky-100',
};

export const GENDER_LABEL: Record<Gender, string> = { male: 'Đực', female: 'Cái' };
export const SIZE_LABEL: Record<Size, string> = { small: 'Nhỏ', medium: 'Vừa', large: 'Lớn' };
export const STATUS_LABEL: Record<Status, string> = {
  available: 'Đang tìm nhà',
  pending: 'Đang chờ xác nhận',
  adopted: 'Đã có nhà',
};

export const SPECIES_LIST = Object.keys(SPECIES_LABEL) as Species[];
export const GENDER_LIST = Object.keys(GENDER_LABEL) as Gender[];
export const SIZE_LIST = Object.keys(SIZE_LABEL) as Size[];
export const STATUS_LIST = Object.keys(STATUS_LABEL) as Status[];

export const STORAGE_KEY = 'pawhome.pets.v1';
