import type { Metadata } from "next";
import { Suspense } from "react";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { StaffDirectoryPanel } from "@/components/staff/StaffDirectoryPanel";
import { StaffDirectorySkeleton } from "@/components/staff/StaffDirectorySkeleton";
import type { StaffSearchParams } from "@/lib/staff-params";

export const metadata: Metadata = {
  title: "Staff Directory — Dealy",
  description:
    "Verified campus staff ID numbers, company email addresses, and assigned hardware custody.",
};

interface StaffPageProps {
  searchParams: Promise<StaffSearchParams>;
}

export default function StaffPage({ searchParams }: StaffPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-on-surface lg:flex-row">
      <Sidebar activeHref="/staff" />
      <main className="flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-5 lg:p-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-balance font-display text-2xl font-bold leading-8 tracking-tight text-on-surface">
            Staff Directory
          </h1>
          <p className="text-pretty text-sm text-on-surface-variant">
            Verified campus staff ID numbers, company email addresses, and
            assigned hardware custody.
          </p>
        </header>

        <Suspense fallback={<StaffDirectorySkeleton />}>
          <StaffDirectoryPanel searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
