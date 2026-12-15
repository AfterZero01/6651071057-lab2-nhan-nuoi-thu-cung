import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import PetDetailContent from '../components/PetDetailContent';
import PetFormModal from '../components/PetFormModal';
import { usePets } from '../hooks/usePets';

type Dialog = null | 'edit' | 'delete';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pets, updatePet, deletePet, notify } = usePets();
  const [dialog, setDialog] = useState<Dialog>(null);

  const pet = pets.find((p) => String(p.id) === id);

  useEffect(() => {
    document.title = pet ? `${pet.name} – PawHome` : 'Không tìm thấy thú cưng – PawHome';
  }, [pet]);

  if (!pet) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900">Không tìm thấy thú cưng</h1>
        <p className="mt-2 text-slate-700">Hồ sơ này không tồn tại hoặc đã bị xóa.</p>
        <Link to="/" className="btn btn-primary mt-6">
          Về danh sách
        </Link>
      </div>
    );
  }

  return (
    <article>
      <Link
        to="/"
        className="mb-4 inline-flex rounded text-sm font-semibold text-brand-dark hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-dark"
      >
        ← Quay lại danh sách
      </Link>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 tablet:p-8">
        <h1 className="mb-5 text-3xl font-extrabold text-slate-900">{pet.name}</h1>
        <PetDetailContent pet={pet} />
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
          {pet.status === 'available' && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                updatePet(pet.id, { status: 'pending' });
                notify(`Đã gửi đăng ký nhận nuôi ${pet.name}. Trạng thái: đang chờ xác nhận.`);
              }}
            >
              Đăng ký nhận nuôi
            </button>
          )}
          <button type="button" className="btn btn-outline" onClick={() => setDialog('edit')}>
            Sửa
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setDialog('delete')}>
            Xóa
          </button>
        </div>
      </div>

      {dialog === 'edit' && (
        <PetFormModal
          pet={pet}
          onClose={() => setDialog(null)}
          onSubmit={(input) => {
            updatePet(pet.id, input);
            notify(`Đã cập nhật thông tin của ${input.name}.`);
            setDialog(null);
          }}
        />
      )}
      {dialog === 'delete' && (
        <ConfirmDialog
          title="Xóa thú cưng"
          message={`Bạn chắc chắn muốn xóa hồ sơ của ${pet.name}? Thao tác này không thể hoàn tác.`}
          confirmLabel="Xóa"
          onCancel={() => setDialog(null)}
          onConfirm={() => {
            deletePet(pet.id);
            notify(`Đã xóa ${pet.name}.`);
            navigate('/');
          }}
        />
      )}
    </article>
  );
}
