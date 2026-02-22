import { f1 } from "../../../utils/format";

export default function PoseCard({ yaw, pitch, roll }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg">
      <div className="text-xs text-slate-400">Head Pose</div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Yaw</span>
          <span className="text-sm font-semibold text-slate-100">{f1(yaw)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Pitch</span>
          <span className="text-sm font-semibold text-slate-100">{f1(pitch)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Roll</span>
          <span className="text-sm font-semibold text-slate-100">{f1(roll)}</span>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">Pose estimation (PnP) output</div>
    </div>
  );
}