import { useEffect, useMemo, useReducer, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import FilterPanel from '../components/FilterPanel';
import { SelectField } from '../components/FormFields';
import Modal from '../components/Modal';
import PetCard from '../components/PetCard';
import PetDetailContent from '../components/PetDetailContent';
import PetFormModal from '../components/PetFormModal';
import { countActiveFilters, defaultFilters, filterPets, filtersReducer, SORT_OPTIONS } from '../filters';
import type { SortKey } from '../filters';
import { usePets } from '../hooks/usePets';
import { Link } from 'react-router-dom';

type DialogState = null | { kind: 'create' } | { kind: 'detail' | 'edit' | 'delete'; id: number };

export default function ListPage() {
  const { pets, addPet, updatePet, deletePet, resetData, notify } = usePets();
  const [filters, dispatch] = useReducer(filtersReducer, defaultFilters);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    document.title = 'Danh sách thú cưng cần nhận nuôi – PawHome';
  }, []);

  const results = useMemo(() => filterPets(pets, filters), [pets, filters]);
  const cities = useMemo(() => Array.from(new Set(pets.map((p) => p.city))).sort((a, b) => a.localeCompare(b, 'vi')), [pets]);
  const activeCount = countActiveFilters(filters);
  const activePet = dialog && dialog.kind !== 'create' ? pets.find((p) => p.id === dialog.id) : undefined;
  const close = () => setDialog(null);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Tìm mái ấm cho thú cưng</h1>
          <p className="mt-1 max-w-2xl text-slate-700">Chó, mèo, thỏ, hamster, chim đang chờ một gia đình. Tìm kiếm, lọc theo nhu cầu và gửi đăng ký nhận nuôi.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setDialog({ kind: 'create' })}>
          + Thêm thú cưng
        </button>
      </div>

      <div className="desktop:grid desktop:grid-cols-[280px_1fr] desktop:items-start desktop:gap-6">
        <aside aria-label="Bộ lọc" className="mb-4 desktop:sticky desktop:top-4 desktop:mb-0">
          <button
            type="button"
            className="btn btn-outline mb-3 w-full desktop:hidden"
            aria-expanded={showFilters}
            aria-controls="filter-panel"
            onClick={() => setShowFilters((v) => !v)}
          >
            {showFilters ? 'Ẩn bộ lọc' : 'Hiện bộ lọc'}
            {activeCount > 0 ? ` (${activeCount} đang bật)` : ''}
          </button>
          <div id="filter-panel" className={`${showFilters ? 'block' : 'hidden'} desktop:block`}>
            <FilterPanel filters={filters} dispatch={dispatch} cities={cities} />
          </div>
        </aside>

        <section aria-labelledby="results-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 id="results-heading" className="sr-only">
              Danh sách thú cưng
            </h2>
            <p className="text-base font-semibold text-slate-800" role="status" aria-live="polite">
              Tìm thấy {results.length} / {pets.length} bé
            </p>
            <div className="w-full tablet:w-56">
              <SelectField
                id="sort"
                label="Sắp xếp"
                value={filters.sort}
                onChange={(v) => dispatch({ type: 'set', patch: { sort: v as SortKey } })}
                options={SORT_OPTIONS}
              />
            </div>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-400 bg-white p-10 text-center">
              <p className="text-lg font-semibold text-slate-900">Không có bé nào phù hợp</p>
              <p className="mt-1 text-slate-700">Thử bỏ bớt bộ lọc hoặc đổi từ khóa tìm kiếm.</p>
              <button type="button" className="btn btn-primary mt-4" onClick={() => dispatch({ type: 'reset' })}>
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
              {results.map((pet) => (
                <PetCard key={pet.id} pet={pet} onQuickView={(id) => setDialog({ kind: 'detail', id })} />
              ))}
            </div>
          )}

          <p className="mt-8 text-sm text-slate-700">
            Dữ liệu được lưu trong trình duyệt của bạn (localStorage).{' '}
            <button
              type="button"
              className="rounded font-semibold text-brand-dark underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-dark"
              onClick={() => {
                resetData();
                dispatch({ type: 'reset' });
                notify('Đã khôi phục dữ liệu mẫu ban đầu.');
              }}
            >
              Khôi phục dữ liệu mẫu
            </button>
          </p>
        </section>
      </div>

      {dialog?.kind === 'create' && (
        <PetFormModal
          onClose={close}
          onSubmit={(input) => {
            addPet(input);
            notify(`Đã thêm ${input.name} vào danh sách.`);
            close();
          }}
        />
      )}

      {dialog?.kind === 'detail' && activePet && (
        <Modal title={activePet.name} onClose={close} wide>
          <PetDetailContent pet={activePet} />
          <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
            <button type="button" className="btn btn-outline" onClick={() => setDialog({ kind: 'edit', id: activePet.id })}>
              Sửa
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setDialog({ kind: 'delete', id: activePet.id })}>
              Xóa
            </button>
            <Link to={`/item/${activePet.id}`} className="btn btn-primary" onClick={close}>
              Xem trang đầy đủ
            </Link>
          </div>
        </Modal>
      )}

      {dialog?.kind === 'edit' && activePet && (
        <PetFormModal
          pet={activePet}
          onClose={close}
          onSubmit={(input) => {
            updatePet(activePet.id, input);
            notify(`Đã cập nhật thông tin của ${input.name}.`);
            close();
          }}
        />
      )}

      {dialog?.kind === 'delete' && activePet && (
        <ConfirmDialog
          title="Xóa thú cưng"
          message={`Bạn chắc chắn muốn xóa hồ sơ của ${activePet.name}? Thao tác này không thể hoàn tác.`}
          confirmLabel="Xóa"
          onCancel={close}
          onConfirm={() => {
            deletePet(activePet.id);
            notify(`Đã xóa ${activePet.name}.`);
            close();
          }}
        />
      )}
    </div>
  );
}
