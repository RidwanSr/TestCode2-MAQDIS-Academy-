import { monthlyUsers } from '../data/dashboard';

function buildPath(values, maxValue, width, height, padding) {
  const step = (width - padding * 2) / (values.length - 1);

  return values
    .map((value, index) => {
      const x = padding + index * step;
      const y = height - padding - (value / maxValue) * (height - padding * 2);
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildArea(values, maxValue, width, height, padding) {
  const line = buildPath(values, maxValue, width, height, padding);
  return `${line} L${width - padding} ${height - padding} L${padding} ${height - padding} Z`;
}

export default function UserChart() {
  const width = 900;
  const height = 330;
  const padding = 44;
  const maxValue = 320;
  const total = monthlyUsers.map((item) => item.total);
  const active = monthlyUsers.map((item) => item.active);
  const fresh = monthlyUsers.map((item) => item.fresh);
  const gridLines = [0, 80, 160, 240, 320];

  return (
    <article className="animate-panel rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Statistik User Harian Dalam Satu Tahun</h3>
          <p className="mt-1 text-xs text-slate-400">Perbandingan total, aktif, dan user baru per bulan</p>
        </div>
        <select className="h-9 w-28 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-500 outline-none transition focus:border-orange-400">
          <option>2024</option>
          <option>2025</option>
          <option>2026</option>
        </select>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          className="h-auto w-full"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="Grafik statistik user"
        >
          <defs>
            <linearGradient id="totalGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="activeGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#fb7185" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id="freshGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {gridLines.map((line) => {
            const y = height - padding - (line / maxValue) * (height - padding * 2);
            return (
              <g key={line}>
                <line x1={padding} x2={width - padding} y1={y} y2={y} stroke="#e5e7eb" strokeDasharray="4 6" />
                <text x="14" y={y + 4} className="fill-slate-400 text-[11px]">
                  {line}
                </text>
              </g>
            );
          })}

          {monthlyUsers.map((item, index) => {
            const x = padding + index * ((width - padding * 2) / (monthlyUsers.length - 1));
            return (
              <g key={item.month}>
                <line x1={x} x2={x} y1={padding} y2={height - padding} stroke="#eef2f7" />
                <text x={x} y={height - 14} textAnchor="middle" className="fill-slate-500 text-[10px] sm:text-[11px]">
                  {item.month.slice(0, 3)}
                </text>
              </g>
            );
          })}

          <path d={buildArea(total, maxValue, width, height, padding)} fill="url(#totalGradient)" />
          <path d={buildArea(active, maxValue, width, height, padding)} fill="url(#activeGradient)" />
          <path d={buildArea(fresh, maxValue, width, height, padding)} fill="url(#freshGradient)" />

          <path d={buildPath(total, maxValue, width, height, padding)} fill="none" stroke="#22d3ee" strokeWidth="3" />
          <path d={buildPath(active, maxValue, width, height, padding)} fill="none" stroke="#fb7185" strokeWidth="3" />
          <path d={buildPath(fresh, maxValue, width, height, padding)} fill="none" stroke="#8b5cf6" strokeWidth="3" />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />Total User</span>
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />User Aktif</span>
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-violet-500" />User Baru</span>
      </div>
    </article>
  );
}
