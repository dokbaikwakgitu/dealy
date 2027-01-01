import type { Ticket, TicketChannel, TicketPriority } from "@/types";

export interface TicketStats {
  total: number;
  messages: number;
  ticketed: number;
  resolved: number;
  urgent: number;
  channels: Record<TicketChannel, number>;
}

export const CHANNEL_ORDER: TicketChannel[] = ["Slack", "Email", "Walk-up"];

const PRIORITY_ORDER: Record<TicketPriority, number> = {
  urgent: 0,
  queued: 1,
};

export function summarizeTickets(tickets: Ticket[]): TicketStats {
  const stats: TicketStats = {
    total: 0,
    messages: 0,
    ticketed: 0,
    resolved: 0,
    urgent: 0,
    channels: { Slack: 0, Email: 0, "Walk-up": 0 },
  };

  for (const ticket of tickets) {
    stats.total += 1;
    stats.channels[ticket.channel] += 1;

    if (ticket.priority === "urgent") stats.urgent += 1;
    if (ticket.status === "message") stats.messages += 1;
    if (ticket.status === "ticketed") stats.ticketed += 1;
    if (ticket.status === "resolved") stats.resolved += 1;
  }

  return stats;
}

export function sortQueueTickets(tickets: Ticket[]): Ticket[] {
  return [...tickets].sort((a, b) => {
    const priorityDelta =
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];

    if (priorityDelta !== 0) {
      return priorityDelta;
    }

    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });
}
