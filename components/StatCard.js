import Icon from './Icon';

export default function StatCard({ title, value, caption, gradient, icon, delay = 0 }) {
  return (
    <article
      className={`animate-panel relative overflow-hidden rounded-lg bg-gradient-to-br ${gradient} p-5 text-white shadow-soft`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative z-10">
        <p className="text-xs font-semibold text-white/85">{title}</p>
        <p className="mt-2 text-2xl font-black leading-none tracking-tight sm:text-3xl">{value}</p>
        <p className="mt-2 text-xs font-medium text-white/80">{caption}</p>
      </div>
      <Icon name={icon} className="absolute right-4 top-1/2 h-16 w-16 -translate-y-1/2 text-white/35" />
      <div className="absolute -bottom-10 -right-8 h-28 w-28 rounded-full bg-white/15" />
    </article>
  );
}
