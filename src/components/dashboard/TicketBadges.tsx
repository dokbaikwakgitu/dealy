import type { TicketChannel, TicketPriority, TicketStatus } from "@/types";

// Flow: Map ticket enums -> pill styles from the design system so every badge reads consistently.

const PILL_BASE =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold";

const STATUS_STYLES: Record<TicketStatus, string> = {
  Queued: "bg-primary-container text-on-primary-container",
  Ticketed: "bg-secondary-container text-on-secondary-container",
  Resolved: "bg-status-in-container text-on-status-in-container",
};

const PRIORITY_STYLES: Record<
  TicketPriority,
  { label: string; className: string }
> = {
  urgent: {
    label: "Urgent",
    className: "bg-primary-container text-on-primary-container",
  },
  queued: {
    label: "Normal",
    className: "bg-surface-container text-on-surface-variant",
  },
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={`${PILL_BASE} ${STATUS_STYLES[status]}`}>
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const style = PRIORITY_STYLES[priority];

  return (
    <span className={`${PILL_BASE} ${style.className}`}>{style.label}</span>
  );
}

export function ChannelTag({ channel }: { channel: TicketChannel }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface-low px-2.5 py-0.5 text-xs font-semibold text-on-surface-variant">
      {channel}
    </span>
  );
}
