import { Icon } from "@/components/Icon";
import { CHANNEL_ORDER, type TicketStats } from "@/lib/ticket-stats";
import type { TicketChannel } from "@/types";
import { BreakdownBars } from "./BreakdonwBars";

interface BreakdownRow {
  label: string;
  value: number;
  barClassName: string;
}

const CHANNEL_BARS: Record<TicketChannel, string> = {
  Slack: "bg-primary",
  Email: "bg-secondary",
  "Walk-up": "bg-tertiary",
};

export function TicketBreakdown({ stats }: { stats: TicketStats }) {
  const statusRows: BreakdownRow[] = [
    { label: "Messages", value: stats.messages, barClassName: "bg-primary" },
    { label: "Ticketed", value: stats.ticketed, barClassName: "bg-secondary" },
    { label: "Resolved", value: stats.resolved, barClassName: "bg-tertiary" },
  ];

  const channelRows: BreakdownRow[] = CHANNEL_ORDER.map((channel) => ({
    label: channel,
    value: stats.channels[channel],
    barClassName: CHANNEL_BARS[channel],
  }));

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
              Status Breakdown
            </h2>
            <p className="text-xs text-on-surface-variant">
              Ticket volume by current workflow stage.
            </p>
          </div>
          <Icon name="ticket" className="h-5 w-5 shrink-0 text-secondary" />
        </div>
        <BreakdownBars rows={statusRows} total={stats.total} />
      </section>

      <section className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
              Channel Mix
            </h2>
            <p className="text-xs text-on-surface-variant">
              Where incoming messages originate.
            </p>
          </div>
          <Icon name="forum" className="h-5 w-5 shrink-0 text-primary" />
        </div>
        <BreakdownBars rows={channelRows} total={stats.total} />
      </section>
    </div>
  );
}
