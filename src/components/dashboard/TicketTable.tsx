import {
  ChannelTag,
  PriorityBadge,
  StatusBadge,
} from "@/components/dashboard/TicketBadges";
import { TicketStatusActions } from "@/components/dashboard/TicketStatusActions";
import { formatShortDate } from "@/lib/format";
import type { Ticket } from "@/types";

const TH_CLASS =
  "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-on-surface-variant";

export function TicketTable({ tickets }: { tickets: Ticket[] }) {
  return (
    <section className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
            All Tickets
          </h2>
          <p className="text-xs text-on-surface-variant">
            Every message and its current ticket status.
          </p>
        </div>
        <span className="inline-flex h-6 items-center justify-center self-start rounded-full bg-surface-container px-2.5 text-xs font-semibold tabular-nums text-on-surface-variant sm:self-auto">
          {tickets.length} total
        </span>
      </div>

      <div className="w-full overflow-x-auto rounded-card border border-outline-variant">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-outline-variant bg-surface-low">
            <tr>
              <th scope="col" className={TH_CLASS}>
                Ticket
              </th>
              <th scope="col" className={TH_CLASS}>
                Subject
              </th>
              <th scope="col" className={TH_CLASS}>
                Channel
              </th>
              <th scope="col" className={TH_CLASS}>
                Priority
              </th>
              <th scope="col" className={TH_CLASS}>
                Status
              </th>
              <th scope="col" className={`${TH_CLASS} text-right`}>
                Created
              </th>
              <th scope="col" className={`${TH_CLASS} text-right`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {tickets.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-sm text-on-surface-variant"
                >
                  No tickets yet. New messages will appear here.
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="transition-colors duration-150 ease-out hover:bg-surface-low"
                >
                  <td className="px-4 py-3 align-top font-mono text-[13px] tabular-nums text-on-surface">
                    <span className="block">
                      {ticket.ticket_code ?? ticket.msg_code}
                    </span>
                    {ticket.ticket_code ? (
                      <span className="block font-mono text-xs text-on-surface-variant">
                        {ticket.msg_code}
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <p className="text-sm text-on-surface">{ticket.subject}</p>
                    <p className="line-clamp-1 text-xs text-on-surface-variant">
                      {ticket.body}
                    </p>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <ChannelTag channel={ticket.channel} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-4 py-3 text-right align-top font-mono text-xs tabular-nums text-on-surface-variant">
                    {formatShortDate(ticket.created_at)}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <TicketStatusActions ticket={ticket} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
