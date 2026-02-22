export default function MetricCard({ title, big, rows = [], footer }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg">
      <div className="text-xs text-slate-400">{title}</div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-100">{big}</div>

      <div className="mt-4 space-y-2">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between">
            <span className="text-sm text-slate-400">{r.k}</span>
            <span className="text-sm font-semibold text-slate-100">{r.v}</span>
          </div>
        ))}
      </div>

      {footer ? <div className="mt-4 text-xs text-slate-500">{footer}</div> : null}
    </div>
  );
}