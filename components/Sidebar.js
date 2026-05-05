import { menuSections } from '../data/dashboard';
import Icon from './Icon';

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/35 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 lg:static lg:z-auto lg:w-60 lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-orange-500 text-sm font-black text-white">
            H
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-orange-500">HAHMI</p>
            <p className="truncate text-[11px] font-medium leading-tight text-slate-500">
              Hafalan Al-Quran Metode Irama Maqdis
            </p>
          </div>
        </div>

        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-5">
          {menuSections.map((section) => (
            <div key={section.title}>
              <div className="mb-2 flex items-center justify-between rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
                <span>{section.title}</span>
                <span className="text-slate-400">⌃</span>
              </div>

              <div className="space-y-1">
                {section.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-xs font-medium transition ${
                      item.active
                        ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                        : 'text-slate-500 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                  >
                    <Icon name={item.icon} className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
