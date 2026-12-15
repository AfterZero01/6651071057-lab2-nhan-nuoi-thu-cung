export type Species = 'dog' | 'cat' | 'rabbit' | 'hamster' | 'bird';
export type Gender = 'male' | 'female';
export type Size = 'small' | 'medium' | 'large';
export type Status = 'available' | 'pending' | 'adopted';

export interface Pet {
  id: number;
  name: string;
  species: Species;
  breed: string;
  /** Tuổi tính theo tháng */
  ageMonths: number;
  gender: Gender;
  size: Size;
  color: string;
  city: string;
  vaccinated: boolean;
  neutered: boolean;
  /** Phí nhận nuôi (VND), 0 = miễn phí */
  fee: number;
  status: Status;
  traits: string[];
  description: string;
  shelter: string;
  /** Ngày đăng (ISO) */
  postedAt: string;
  /** Tên bài Wikipedia (EN) của giống này, dùng để lấy ảnh thật; bỏ trống = ảnh chung theo loài */
  imageTitle?: string;
}

/** Dữ liệu người dùng nhập khi thêm/sửa (id và ngày đăng do hệ thống cấp) */
export type PetInput = Omit<Pet, 'id' | 'postedAt'>;
