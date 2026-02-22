import { f1 } from "../../../utils/format";

export default function DistractionCard({ seconds }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg md:col-span-3">
      <div className="text-xs text-slate-400">Distraction</div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-100">{f1(seconds)} s</div>
      <div className="mt-4 text-xs text-slate-500">Rule: if &gt; 2.0s → distraction alert</div>
    </div>
  );
}