import { Icon } from "@/components/Icon";
import { PriorityBadge } from "@/components/dashboard/TicketBadges";
import { formatRelativeTime } from "@/lib/format";
import type { Ticket } from "@/types";

export function TicketQueue({ tickets }: { tickets: Ticket[] }) {
  return (
    <section className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
            Message-to-Ticket Queue
          </h2>
          <span
            role="status"
            className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary-container px-2 text-xs font-semibold tabular-nums text-on-primary-container"
          >
            {tickets.length}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant">
          Incoming messages awaiting a ticket code.
        </p>
      </div>

      {tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-control border border-dashed border-outline-variant bg-surface-low px-4 py-10 text-center">
          <Icon name="check" className="h-6 w-6 text-status-in" />
          <p className="text-sm font-semibold text-on-surface">Queue is clear</p>
          <p className="text-xs text-on-surface-variant">
            Every incoming message has been ticketed or resolved.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <article className="flex flex-col gap-2 rounded-control border border-outline-variant bg-surface-low/60 p-4">
                <header className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-semibold leading-snug text-on-surface">
                        {ticket.subject}
                      </h3>
                      <PriorityBadge priority={ticket.priority} />
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      <span className="font-mono text-xs">
                        {ticket.msg_code}
                      </span>{" "}
                      · {ticket.channel}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-on-surface-variant">
                    {formatRelativeTime(ticket.created_at)}
                  </span>
                </header>

                <p className="text-pretty text-sm text-on-surface-variant">
                  {ticket.body}
                </p>

                <footer className="flex items-center justify-between gap-2 border-t border-outline-variant pt-3">
                  <span className="font-mono text-xs text-on-surface-variant">
                    {ticket.ticket_code ?? "No ticket code yet"}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant">
                    Awaiting ticket
                  </span>
                </footer>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
