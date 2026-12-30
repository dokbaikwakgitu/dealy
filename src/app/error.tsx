"use client";

import { useEffect } from "react";

// Flow: Route-level error boundary for the dashboard -> log the failure, show a safe message, and offer retry() to re-render the segment.
export default function DashboardError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard failed to render:", error);
  }, [error]);

  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="flex max-w-md flex-col gap-3 rounded-card border border-outline-variant bg-surface-lowest p-6 shadow-card">
        <h1 className="font-display text-xl font-bold tracking-tight text-on-surface">
          Dashboard unavailable
        </h1>
        <p className="text-sm text-on-surface-variant">
          We could not load the helpdesk data right now. Please try again in a
          moment.
        </p>
        {digest ? (
          <p className="font-mono text-xs text-on-surface-variant">
            Reference: {digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => retry()}
          className="mt-2 inline-flex w-fit items-center justify-center rounded-control bg-primary px-4 py-2 text-[13px] font-semibold text-on-primary transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
