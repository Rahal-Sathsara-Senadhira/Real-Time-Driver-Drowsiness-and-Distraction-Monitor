export default function CameraCard({ frameB64 }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-lg md:col-span-3">
      <div className="text-xs text-slate-400">Live Camera Feed</div>

      <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
        {frameB64 ? (
          <img
            className="h-auto w-full"
            src={`data:image/jpeg;base64,${frameB64}`}
            alt="Live camera"
          />
        ) : (
          <div className="flex h-[280px] items-center justify-center text-sm text-slate-500">
            Waiting for camera frames…
          </div>
        )}
      </div>

      <div className="mt-3 text-xs text-slate-500">
        Tip: If it stays blank, check backend camera device index (0/1/2).
      </div>
    </div>
  );
}