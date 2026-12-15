import { useState } from 'react';
import type { FormEvent } from 'react';
import { GENDER_LABEL, GENDER_LIST, SIZE_LABEL, SIZE_LIST, SPECIES_LABEL, SPECIES_LIST, STATUS_LABEL, STATUS_LIST } from '../constants';
import type { Gender, Pet, PetInput, Size, Species, Status } from '../types';
import { Checkbox, SelectField, TextAreaField, TextField } from './FormFields';
import Modal from './Modal';

interface FormState {
  name: string;
  species: Species;
  breed: string;
  ageMonths: string;
  gender: Gender;
  size: Size;
  color: string;
  city: string;
  fee: string;
  status: Status;
  vaccinated: boolean;
  neutered: boolean;
  traits: string;
  shelter: string;
  description: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

/** Thứ tự các trường để focus vào lỗi đầu tiên */
const FIELD_ORDER: (keyof FormState)[] = ['name', 'breed', 'ageMonths', 'color', 'city', 'fee', 'shelter', 'description'];

const EMPTY: FormState = {
  name: '',
  species: 'dog',
  breed: '',
  ageMonths: '',
  gender: 'male',
  size: 'small',
  color: '',
  city: '',
  fee: '0',
  status: 'available',
  vaccinated: false,
  neutered: false,
  traits: '',
  shelter: '',
  description: '',
};

function fromPet(pet: Pet): FormState {
  return {
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    ageMonths: String(pet.ageMonths),
    gender: pet.gender,
    size: pet.size,
    color: pet.color,
    city: pet.city,
    fee: String(pet.fee),
    status: pet.status,
    vaccinated: pet.vaccinated,
    neutered: pet.neutered,
    traits: pet.traits.join(', '),
    shelter: pet.shelter,
    description: pet.description,
  };
}

function validate(s: FormState): Errors {
  const errors: Errors = {};
  const name = s.name.trim();
  if (name.length < 2 || name.length > 40) errors.name = 'Tên từ 2 đến 40 ký tự.';
  if (!s.breed.trim()) errors.breed = 'Vui lòng nhập giống.';
  const age = Number(s.ageMonths);
  if (s.ageMonths.trim() === '' || !Number.isInteger(age) || age < 0 || age > 360) errors.ageMonths = 'Tuổi là số nguyên từ 0 đến 360 tháng.';
  if (!s.color.trim()) errors.color = 'Vui lòng nhập màu lông.';
  if (!s.city.trim()) errors.city = 'Vui lòng nhập khu vực.';
  const fee = Number(s.fee);
  if (s.fee.trim() === '' || !Number.isFinite(fee) || fee < 0 || fee > 100000000) errors.fee = 'Phí từ 0 đến 100.000.000 ₫ (0 = miễn phí).';
  if (!s.shelter.trim()) errors.shelter = 'Vui lòng nhập nơi chăm sóc.';
  if (s.description.trim().length < 10) errors.description = 'Mô tả cần ít nhất 10 ký tự.';
  return errors;
}

function toInput(s: FormState): PetInput {
  return {
    name: s.name.trim(),
    species: s.species,
    breed: s.breed.trim(),
    ageMonths: Number(s.ageMonths),
    gender: s.gender,
    size: s.size,
    color: s.color.trim(),
    city: s.city.trim(),
    fee: Number(s.fee),
    status: s.status,
    vaccinated: s.vaccinated,
    neutered: s.neutered,
    traits: s.traits
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    shelter: s.shelter.trim(),
    description: s.description.trim(),
  };
}

interface PetFormModalProps {
  /** Có pet → chế độ sửa; không có → thêm mới */
  pet?: Pet;
  onSubmit: (input: PetInput) => void;
  onClose: () => void;
}

export default function PetFormModal({ pet, onSubmit, onClose }: PetFormModalProps) {
  const [form, setForm] = useState<FormState>(() => (pet ? fromPet(pet) : EMPTY));
  const [errors, setErrors] = useState<Errors>({});

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`pet-${firstInvalid}`)?.focus();
      return;
    }
    onSubmit(toInput(form));
  };

  return (
    <Modal title={pet ? `Sửa thông tin: ${pet.name}` : 'Thêm thú cưng mới'} onClose={onClose} wide>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 tablet:grid-cols-2">
          <TextField id="pet-name" label="Tên *" value={form.name} onChange={(v) => set('name', v)} error={errors.name} autoFocus required />
          <SelectField
            id="pet-species"
            label="Loài *"
            value={form.species}
            onChange={(v) => set('species', v as Species)}
            options={SPECIES_LIST.map((s) => ({ value: s, label: SPECIES_LABEL[s] }))}
          />
          <TextField id="pet-breed" label="Giống *" value={form.breed} onChange={(v) => set('breed', v)} error={errors.breed} required />
          <TextField
            id="pet-ageMonths"
            label="Tuổi (tháng) *"
            type="number"
            min={0}
            max={360}
            value={form.ageMonths}
            onChange={(v) => set('ageMonths', v)}
            error={errors.ageMonths}
            required
          />
          <SelectField
            id="pet-gender"
            label="Giới tính *"
            value={form.gender}
            onChange={(v) => set('gender', v as Gender)}
            options={GENDER_LIST.map((g) => ({ value: g, label: GENDER_LABEL[g] }))}
          />
          <SelectField
            id="pet-size"
            label="Kích cỡ *"
            value={form.size}
            onChange={(v) => set('size', v as Size)}
            options={SIZE_LIST.map((s) => ({ value: s, label: SIZE_LABEL[s] }))}
          />
          <TextField id="pet-color" label="Màu lông *" value={form.color} onChange={(v) => set('color', v)} error={errors.color} required />
          <TextField id="pet-city" label="Khu vực *" value={form.city} onChange={(v) => set('city', v)} error={errors.city} placeholder="VD: Đà Nẵng" required />
          <TextField
            id="pet-fee"
            label="Phí nhận nuôi (₫) *"
            type="number"
            min={0}
            value={form.fee}
            onChange={(v) => set('fee', v)}
            error={errors.fee}
            hint="Nhập 0 nếu miễn phí."
            required
          />
          <SelectField
            id="pet-status"
            label="Trạng thái *"
            value={form.status}
            onChange={(v) => set('status', v as Status)}
            options={STATUS_LIST.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
          />
          <TextField id="pet-shelter" label="Nơi chăm sóc *" value={form.shelter} onChange={(v) => set('shelter', v)} error={errors.shelter} required />
          <TextField id="pet-traits" label="Tính cách" value={form.traits} onChange={(v) => set('traits', v)} hint="Ngăn cách bằng dấu phẩy, VD: Hiền, Thích tắm" />
        </div>
        <TextAreaField id="pet-description" label="Mô tả *" value={form.description} onChange={(v) => set('description', v)} error={errors.description} />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Checkbox id="pet-vaccinated" label="Đã tiêm phòng" checked={form.vaccinated} onChange={(v) => set('vaccinated', v)} />
          <Checkbox id="pet-neutered" label="Đã triệt sản" checked={form.neutered} onChange={(v) => set('neutered', v)} />
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Hủy
          </button>
          <button type="submit" className="btn btn-primary">
            {pet ? 'Lưu thay đổi' : 'Thêm thú cưng'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
