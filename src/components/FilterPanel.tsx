import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dispatch } from 'react';
import { GENDER_LABEL, GENDER_LIST, SIZE_LABEL, SIZE_LIST, SPECIES_LABEL, SPECIES_LIST, STATUS_LABEL, STATUS_LIST } from '../constants';
import { AGE_OPTIONS, FEE_OPTIONS } from '../filters';
import type { AgeGroup, FeeGroup, FilterAction, Filters } from '../filters';
import type { Gender, Size, Species, Status } from '../types';
import { debounce } from '../utils';
import { Checkbox, SelectField, TextField } from './FormFields';

interface FilterPanelProps {
  filters: Filters;
  dispatch: Dispatch<FilterAction>;
  cities: string[];
}

export default function FilterPanel({ filters, dispatch, cities }: FilterPanelProps) {
  // Ô tìm kiếm hiển thị ngay khi gõ; bộ lọc thật chỉ cập nhật sau 300ms ngừng gõ
  const [text, setText] = useState(filters.query);
  const latestText = useRef(text);

  const applyQuery = useMemo(
    () =>
      debounce((value: string) => {
        // bỏ qua nếu người dùng đã gõ tiếp hoặc bấm "Đặt lại" trong lúc chờ
        if (latestText.current === value) dispatch({ type: 'set', patch: { query: value } });
      }, 300),
    [dispatch],
  );

  // Khi bộ lọc bị đặt lại từ bên ngoài, đồng bộ lại ô tìm kiếm
  useEffect(() => {
    if (filters.query === '' && latestText.current !== '') {
      latestText.current = '';
      setText('');
    }
  }, [filters.query]);

  const onSearch = (value: string) => {
    latestText.current = value;
    setText(value);
    applyQuery(value);
  };

  const set = (patch: Partial<Filters>) => dispatch({ type: 'set', patch });

  return (
    <form
      role="search"
      aria-label="Tìm kiếm và bộ lọc thú cưng"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <TextField id="flt-query" label="Tìm kiếm" type="search" value={text} onChange={onSearch} placeholder="Tên, giống, màu lông, tính cách…" />
      <SelectField
        id="flt-species"
        label="Loài"
        value={filters.species}
        onChange={(v) => set({ species: v as Species | '' })}
        emptyLabel="Tất cả loài"
        options={SPECIES_LIST.map((s) => ({ value: s, label: SPECIES_LABEL[s] }))}
      />
      <SelectField
        id="flt-gender"
        label="Giới tính"
        value={filters.gender}
        onChange={(v) => set({ gender: v as Gender | '' })}
        emptyLabel="Tất cả"
        options={GENDER_LIST.map((g) => ({ value: g, label: GENDER_LABEL[g] }))}
      />
      <SelectField
        id="flt-size"
        label="Kích cỡ"
        value={filters.size}
        onChange={(v) => set({ size: v as Size | '' })}
        emptyLabel="Tất cả kích cỡ"
        options={SIZE_LIST.map((s) => ({ value: s, label: SIZE_LABEL[s] }))}
      />
      <SelectField
        id="flt-age"
        label="Độ tuổi"
        value={filters.age}
        onChange={(v) => set({ age: v as AgeGroup })}
        emptyLabel="Mọi độ tuổi"
        options={AGE_OPTIONS}
      />
      <SelectField
        id="flt-fee"
        label="Phí nhận nuôi"
        value={filters.fee}
        onChange={(v) => set({ fee: v as FeeGroup })}
        emptyLabel="Mọi mức phí"
        options={FEE_OPTIONS}
      />
      <SelectField
        id="flt-city"
        label="Khu vực"
        value={filters.city}
        onChange={(v) => set({ city: v })}
        emptyLabel="Tất cả khu vực"
        options={cities.map((c) => ({ value: c, label: c }))}
      />
      <SelectField
        id="flt-status"
        label="Trạng thái"
        value={filters.status}
        onChange={(v) => set({ status: v as Status | '' })}
        emptyLabel="Tất cả trạng thái"
        options={STATUS_LIST.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
      />
      <Checkbox id="flt-vacc" label="Chỉ hiện bé đã tiêm phòng" checked={filters.vaccinatedOnly} onChange={(v) => set({ vaccinatedOnly: v })} />
      <button type="button" className="btn btn-outline w-full" onClick={() => dispatch({ type: 'reset' })}>
        Đặt lại bộ lọc
      </button>
    </form>
  );
}
