
import type {
  NewTicketStatus,
  TicketChannel,
  TicketPriority,
  TicketStatus,
} from "@/types";

export const CHANNELS: TicketChannel[] = ["Slack", "Email", "Walk-up"];

export interface PriorityOption {
  value: TicketPriority;
  label: string;
}

export const PRIORITY_OPTIONS: PriorityOption[] = [
  { value: "queued", label: "Normal" },
  { value: "urgent", label: "Urgent" },
];

export interface StatusOption {
  value: NewTicketStatus;
  label: string;
}

export const CREATE_STATUS_OPTIONS: StatusOption[] = [
  { value: "message", label: "Message" },
  { value: "ticketed", label: "Ticketed" },
];

export const STATUS_LABELS: Record<TicketStatus, string> = {
  message: "Message",
  ticketed: "Ticketed",
  resolved: "Resolved",
};
