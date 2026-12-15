import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <NavLink
          to="/"
          className="flex items-center gap-2 rounded-lg text-xl font-extrabold text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
        >
          <svg aria-hidden="true" viewBox="0 0 64 64" className="h-8 w-8">
            <rect width="64" height="64" rx="14" fill="#059669" />
            <g fill="#fff">
              <ellipse cx="32" cy="42" rx="12" ry="9" />
              <ellipse cx="17" cy="30" rx="5" ry="7" />
              <ellipse cx="47" cy="30" rx="5" ry="7" />
              <ellipse cx="26" cy="19" rx="5" ry="7" />
              <ellipse cx="38" cy="19" rx="5" ry="7" />
            </g>
          </svg>
          PawHome
        </NavLink>
        <nav aria-label="Điều hướng chính">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-semibold hover:bg-brand-softer focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-dark ${
                isActive ? 'bg-brand-soft text-brand-darker' : 'text-slate-800'
              }`
            }
          >
            Danh sách thú cưng
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
