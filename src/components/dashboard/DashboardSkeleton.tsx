// Flow: Static fallback for the <Suspense> boundary -> mirrors the KPI strip, two-column panels, and table while tickets stream in.
export function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading tickets…</span>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex h-[118px] animate-pulse flex-col justify-between rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 rounded-full bg-surface-high" />
              <div className="h-5 w-5 rounded bg-surface-high" />
            </div>
            <div className="h-9 w-16 rounded bg-surface-high" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <div className="h-[360px] animate-pulse rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
            <div className="h-5 w-56 rounded bg-surface-high" />
            <div className="mt-6 flex flex-col gap-3">
              <div className="h-24 rounded-control bg-surface-high" />
              <div className="h-24 rounded-control bg-surface-high" />
            </div>
          </div>
        </div>
        <div className="xl:col-span-5">
          <div className="h-[360px] animate-pulse rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
            <div className="h-5 w-40 rounded bg-surface-high" />
            <div className="mt-6 flex flex-col gap-4">
              <div className="h-4 w-full rounded-full bg-surface-high" />
              <div className="h-4 w-full rounded-full bg-surface-high" />
              <div className="h-4 w-full rounded-full bg-surface-high" />
            </div>
          </div>
        </div>
      </div>

      <div className="h-[320px] animate-pulse rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
        <div className="h-5 w-36 rounded bg-surface-high" />
        <div className="mt-6 h-56 rounded-control bg-surface-high" />
      </div>
    </div>
  );
}
