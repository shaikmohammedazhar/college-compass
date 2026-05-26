export function LoadingSkeleton() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
      <div className="mb-5 h-48 w-full rounded-3xl bg-slate-200" />
      <div className="space-y-3">
        <div className="h-5 w-3/4 rounded-full bg-slate-200" />
        <div className="h-4 w-1/2 rounded-full bg-slate-200" />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="h-10 rounded-3xl bg-slate-200" />
          <div className="h-10 rounded-3xl bg-slate-200" />
        </div>
        <div className="h-12 rounded-3xl bg-slate-200" />
      </div>
    </div>
  );
}
