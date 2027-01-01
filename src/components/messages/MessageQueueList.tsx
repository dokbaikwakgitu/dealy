import Link from "next/link";

import { PriorityBadge, StatusBadge } from "@/components/dashboard/TicketBadges";
import { QueueToolbar } from "@/components/messages/QueueToolbar";
import { formatRelativeTime } from "@/lib/format";
import { QUEUE_ROUTE, buildQueueHref, type QueueQuery } from "@/lib/queue-params";
import { cn } from "@/lib/utils";
import type { TicketWithStaff } from "@/types";

const ITEM_BASE =
  "flex w-full flex-col gap-1 rounded-control border p-4 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2";

const ITEM_SELECTED = "border-primary bg-primary-container/40";

const ITEM_IDLE =
  "border-outline-variant bg-surface-low/40 hover:bg-surface-low";

interface MessageQueueListProps {
  tickets: TicketWithStaff[];
  query: QueueQuery;
  totalCount: number;
  pendingCount: number;
  ticketedCount: number;
}

export function MessageQueueList({
  tickets,
  query,
  totalCount,
  pendingCount,
  ticketedCount,
}: MessageQueueListProps) {
  const hasFilters = query.channel !== "all" || query.status !== "all";

  return (
    <section
      aria-label="Incoming messages"
      className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3">
        <h2 className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
          Incoming Queue
        </h2>
        <span
          role="status"
          className="font-mono text-xs tabular-nums text-on-surface-variant"
        >
          {pendingCount} pending · {ticketedCount} ticketed
        </span>
      </div>

      <QueueToolbar query={query} />

      {hasFilters ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-surface-low px-3 py-2">
          <p className="text-xs text-on-surface-variant">
            Showing {tickets.length} of {totalCount} messages.
          </p>
          <Link
            href={QUEUE_ROUTE}
            className="text-xs font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
          >
            Clear filters
          </Link>
        </div>
      ) : null}

      {tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-1 rounded-control border border-dashed border-outline-variant bg-surface-low px-4 py-10 text-center">
          <p className="text-sm font-semibold text-on-surface">
            {hasFilters
              ? "No messages match these filters"
              : "The queue is empty"}
          </p>
          <p className="text-xs text-on-surface-variant">
            {hasFilters
              ? "Clear the channel and status filters to see the full queue."
              : "New Slack, Email, and walk-up requests will appear here."}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {tickets.map((ticket) => {
            const isSelected = ticket.id === query.selectedId;

            return (
              <li key={ticket.id}>
                <Link
                  href={buildQueueHref(query, { selectedId: ticket.id })}
                  scroll={false}
                  aria-current={isSelected ? "true" : undefined}
                  className={cn(ITEM_BASE, isSelected ? ITEM_SELECTED : ITEM_IDLE)}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-medium text-primary">
                      {ticket.msg_code} · {ticket.channel}
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-on-surface-variant">
                      {formatRelativeTime(ticket.created_at)}
                    </span>
                  </div>

                  <p className="text-[15px] font-semibold leading-snug text-on-surface">
                    {ticket.subject}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                    {ticket.ticket_code ? (
                      <span className="font-mono text-xs tabular-nums text-on-surface-variant">
                        {ticket.ticket_code}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs text-on-surface-variant">
                    <span className="font-semibold text-on-surface">
                      {ticket.requester
                        ? `${ticket.requester.full_name} (${ticket.requester.staff_id})`
                        : `Requester ${ticket.requester_id.slice(0, 8)}`}
                    </span>
                    {" · "}
                    {ticket.assignee
                      ? `Assignee: ${ticket.assignee.full_name}`
                      : "Unassigned"}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
