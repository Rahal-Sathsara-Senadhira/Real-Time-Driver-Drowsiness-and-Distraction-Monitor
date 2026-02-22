import { f1 } from "../../../utils/format";

function badge(level) {
  // 0 green, 1 yellow, 2 orange, 3 red
  if (level === 0) return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  if (level === 1) return "bg-yellow-500/15 text-yellow-300 border-yellow-500/30";
  if (level === 2) return "bg-orange-500/15 text-orange-300 border-orange-500/30";
  if (level === 3) return "bg-red-500/15 text-red-300 border-red-500/30";
  return "bg-slate-500/15 text-slate-300 border-slate-500/30";
}

function statusText(s) {
  if (s.connection === "connecting") return "Connecting…";
  if (s.connection === "disconnected") return "Disconnected";
  return `Level ${s.alert_level} — ${s.alert_text}`;
}

export default function StatusBar({ state }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg">
      <div className="text-xs text-slate-400">System Status</div>

      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 ${badge(state.alert_level)}`}>
          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-80" />
          <span className="text-sm font-semibold">{statusText(state)}</span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/40 px-3 py-2">
          <span className="text-xs text-slate-400">FPS</span>
          <span className="text-sm font-semibold text-slate-100">{f1(state.fps)}</span>
        </div>
      </div>

      <div className="mt-3 text-xs text-slate-500">
        Alert Levels: 0=Normal, 1=Visual, 2=Moderate, 3=Critical
      </div>
    </div>
  );
}