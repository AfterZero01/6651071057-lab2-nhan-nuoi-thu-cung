import { STATUS_LABEL } from '../constants';
import type { Status } from '../types';

const STYLE: Record<Status, string> = {
  available: 'bg-brand-soft text-brand-darker',
  pending: 'bg-amber-100 text-amber-900',
  adopted: 'bg-slate-200 text-slate-800',
};

export default function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}
