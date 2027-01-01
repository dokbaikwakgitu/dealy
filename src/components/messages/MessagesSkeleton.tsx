export function MessagesSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading the message queue…</span>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          <div className="h-8 w-72 animate-pulse rounded bg-surface-high" />
          <div className="h-4 w-full animate-pulse rounded bg-surface-high" />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-7 w-24 animate-pulse rounded-full bg-surface-high"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-5">
          <div className="flex animate-pulse flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
            <div className="h-6 w-40 rounded bg-surface-high" />
            <div className="flex flex-col gap-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-28 rounded-control bg-surface-high" />
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 xl:col-span-7">
          <div className="flex animate-pulse flex-col gap-5 rounded-card border border-outline-variant bg-surface-lowest p-6 shadow-card">
            <div className="h-8 w-64 rounded bg-surface-high" />
            <div className="h-28 rounded-control bg-surface-high" />
            <div className="h-16 rounded bg-surface-high" />
            <div className="h-10 w-48 rounded-control bg-surface-high" />
          </div>
        </div>
      </div>
    </div>
  );
}
