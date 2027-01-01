export function StaffDirectorySkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card"
    >
      <span className="sr-only">Loading the staff directory…</span>

      <div className="h-10 w-full max-w-md animate-pulse rounded-control bg-surface-high" />

      <div className="flex flex-col gap-2 rounded-card border border-outline-variant p-4">
        <div className="h-8 w-full animate-pulse rounded bg-surface-high" />
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-10 w-full animate-pulse rounded bg-surface-high"
          />
        ))}
      </div>
    </div>
  );
}
