export default function SummaryCard({ title, value, label, delay = 0 }) {
  return (
    <article
      className="animate-panel rounded-lg bg-white p-5 shadow-soft ring-1 ring-slate-200"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="max-w-48 text-xs font-bold leading-relaxed text-slate-900">{title}</p>
      <p className="mt-4 text-4xl font-black tracking-tight text-slate-900">{value}</p>
      <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        {label}
      </div>
    </article>
  );
}
