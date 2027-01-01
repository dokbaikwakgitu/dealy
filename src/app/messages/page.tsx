import type { Metadata } from "next";
import { Suspense } from "react";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { MessageTriage } from "@/components/messages/MessageTriage";
import { MessagesSkeleton } from "@/components/messages/MessagesSkeleton";
import type { QueueSearchParams } from "@/lib/queue-params";

export const metadata: Metadata = {
  title: "Message & Ticket Triage — Dealy",
  description:
    "Triage incoming Slack, Email, and walk-up requests and convert them into tracked tickets.",
};

interface MessagesPageProps {
  searchParams: Promise<QueueSearchParams>;
}

export default function MessagesPage({ searchParams }: MessagesPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-on-surface lg:flex-row">
      <Sidebar activeHref="/messages" />
      <main className="flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-5 lg:p-6">
        <Suspense fallback={<MessagesSkeleton />}>
          <MessageTriage searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
