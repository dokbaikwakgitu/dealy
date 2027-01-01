import { ChannelFilterPills } from "@/components/messages/ChannelFilterPills";
import { MessageInspector } from "@/components/messages/MessageInspector";
import { MessageQueueList } from "@/components/messages/MessageQueueList";
import { getTicketsWithStaff } from "@/lib/data-service";
import {
  applyQueueQuery,
  parseQueueQuery,
  type QueueSearchParams,
} from "@/lib/queue-params";

interface MessageTriageProps {
  searchParams: Promise<QueueSearchParams>;
}

export async function MessageTriage({ searchParams }: MessageTriageProps) {
  const query = parseQueueQuery(await searchParams);
  const tickets = await getTicketsWithStaff();
  const visibleTickets = applyQueueQuery(tickets, query);
  const selectedTicket =
    tickets.find((ticket) => ticket.id === query.selectedId) ??
    visibleTickets.at(0) ??
    null;
  const activeQuery = { ...query, selectedId: selectedTicket?.id ?? null };

  const pendingCount = tickets.filter(
    (ticket) => ticket.status === "message",
  ).length;
  const ticketedCount = tickets.filter(
    (ticket) => ticket.status === "ticketed",
  ).length;

  return (
    <>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-1">
          <h1 className="text-balance font-display text-2xl font-bold leading-8 tracking-tight text-on-surface">
            Message &amp; Ticket Triage
          </h1>
          <p className="text-pretty text-sm text-on-surface-variant">
            Inspect incoming Slack, Email, and walk-up requests, verify requester
            staff IDs, and convert messages into tracked tickets.
          </p>
        </div>

        <ChannelFilterPills query={activeQuery} />
      </header>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-5">
          <MessageQueueList
            tickets={visibleTickets}
            query={activeQuery}
            totalCount={tickets.length}
            pendingCount={pendingCount}
            ticketedCount={ticketedCount}
          />
        </div>

        <div className="min-w-0 xl:col-span-7">
          <MessageInspector ticket={selectedTicket} />
        </div>
      </div>
    </>
  );
}
