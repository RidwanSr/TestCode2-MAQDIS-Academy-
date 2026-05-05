import Icon from './Icon';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 lg:hidden"
          aria-label="Buka menu"
        >
          <span className="h-0.5 w-5 rounded bg-current before:block before:h-0.5 before:w-5 before:-translate-y-2 before:rounded before:bg-current after:block after:h-0.5 after:w-5 after:translate-y-1.5 after:rounded after:bg-current" />
        </button>
        <div>
          <p className="text-xs font-medium text-slate-400">Admin HQ</p>
          <h2 className="text-sm font-semibold text-slate-900 sm:text-base">Dashboard</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="hidden rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-50 sm:inline-flex"
        >
          2024
        </button>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <Icon name="user" className="h-4 w-4" />
          </div>
          <span className="hidden text-xs font-semibold text-slate-500 sm:inline">Admin HQ</span>
          <span className="text-slate-400">⌄</span>
        </div>
      </div>
    </header>
  );
}
