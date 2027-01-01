"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function StaffError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Staff directory failed to render:", error);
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
          Staff directory unavailable
        </h1>
        <p className="text-sm text-on-surface-variant">
          We could not load the staff directory right now. Please try again in a
          moment.
        </p>
        {digest ? (
          <p className="font-mono text-xs text-on-surface-variant">
            Reference: {digest}
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Button type="button" onClick={() => retry()}>
            Try again
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/">Back to dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
