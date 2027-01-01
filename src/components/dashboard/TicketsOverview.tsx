import { KpiStrip } from "@/components/dashboard/KpiStrip";
import { TicketBreakdown } from "@/components/dashboard/TicketBreakdown";
import { TicketQueue } from "@/components/dashboard/TicketQueue";
import { TicketTable } from "@/components/dashboard/TicketTable";
import { getTickets } from "@/lib/data-service";
import { sortQueueTickets, summarizeTickets } from "@/lib/ticket-stats";

export async function TicketsOverview() {
  const tickets = await getTickets();
  const stats = summarizeTickets(tickets);
  const messageTickets = sortQueueTickets(
    tickets.filter((ticket) => ticket.status === "message"),
  );

  return (
    <div className="flex flex-col gap-6">
      <KpiStrip stats={stats} />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <TicketQueue tickets={messageTickets} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <TicketBreakdown stats={stats} />
        </div>
      </div>

      <TicketTable tickets={tickets} />
    </div>
  );
}
