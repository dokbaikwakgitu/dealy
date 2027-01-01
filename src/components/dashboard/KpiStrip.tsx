import { CHANNEL_ORDER, type TicketStats } from "@/lib/ticket-stats";
import { KpiCard } from "./KpiCard";

export function KpiStrip({ stats }: { stats: TicketStats }) {
  const activeChannels = CHANNEL_ORDER.filter(
    (channel) => stats.channels[channel] > 0,
  ).length;
  const resolvedPercent =
    stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

  return (
    <section
      aria-label="Operational metrics"
      className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <KpiCard
        label="Message Queue"
        value={stats.messages}
        icon="inbox"
        iconClassName="text-primary"
        hint={`${stats.ticketed} ticketed`}
      />
      <KpiCard
        label="Total Tickets"
        value={stats.total}
        icon="ticket"
        iconClassName="text-secondary"
        hint={`${activeChannels} channel${activeChannels === 1 ? "" : "s"} active`}
      />
      <KpiCard
        label="Urgent Priority"
        value={stats.urgent}
        icon="alert"
        iconClassName="text-error"
        badge={
          stats.urgent > 0
            ? {
                label: "Needs attention",
                className: "bg-error-container text-on-error-container",
              }
            : {
                label: "All clear",
                className: "bg-status-in-container text-on-status-in-container",
              }
        }
      />
      <KpiCard
        label="Resolved"
        value={stats.resolved}
        icon="check"
        iconClassName="text-status-in"
        hint={`${resolvedPercent}% of all tickets`}
      />
    </section>
  );
}
