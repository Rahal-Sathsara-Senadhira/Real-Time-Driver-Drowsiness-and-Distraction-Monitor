import { useDashboardRealtime } from "../../hooks/useDashboardRealtime";
import StatusBar from "./components/StatusBar";
import MetricCard from "./components/MetricCard";
import PoseCard from "./components/PoseCard";
import DistractionCard from "./components/DistractionCard";
import { f1, f3 } from "../../utils/format";

export default function Dashboard() {
  const wsUrl = "ws://localhost:8000/ws"; // we will build backend next
  const s = useDashboardRealtime(wsUrl);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold">Driver Monitoring Dashboard</h1>
          <p className="text-sm text-slate-400">
            Real-time drowsiness & distraction metrics (WebSocket streaming)
          </p>
        </div>

        <div className="mt-5">
          <StatusBar state={s} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <MetricCard
            title="Eye State"
            big={(s.eyes || "—").toUpperCase()}
            rows={[
              { k: "EAR", v: f3(s.ear) },
              { k: "PERCLOS (%)", v: f1(s.perclos) },
            ]}
            footer="Computed from periocular landmarks"
          />

          <MetricCard
            title="Mouth / Yawn"
            big={s.yawn ? "YAWN DETECTED" : "NORMAL"}
            rows={[{ k: "MAR", v: f3(s.mar) }]}
            footer="Yawning inferred from MAR + duration"
          />

          <PoseCard yaw={s.yaw} pitch={s.pitch} roll={s.roll} />

          <DistractionCard seconds={s.distraction_sec} />
        </div>

        <div className="mt-6 text-xs text-slate-500">
          Tip: once backend is running, metrics will update instantly.
        </div>
      </div>
    </div>
  );
}