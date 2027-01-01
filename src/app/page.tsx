import { Suspense } from "react";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TicketsOverview } from "@/components/dashboard/TicketsOverview";

// Flow: Server Component shell -> sidebar + header are static -> tickets stream inside <Suspense> while getTickets() resolves.
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-on-surface lg:flex-row">
      <Sidebar />
      <main className="flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-5 lg:p-6">
        <DashboardHeader />
        <Suspense fallback={<DashboardSkeleton />}>
          <TicketsOverview />
        </Suspense>
      </main>
    </div>
  );
}

