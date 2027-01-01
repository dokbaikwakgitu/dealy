import { z } from "zod";

import { CHANNELS } from "@/lib/constants";
import type { TicketPriority, TicketStatus, TicketWithStaff } from "@/types";

export const QUEUE_ROUTE = "/messages";

export const CHANNEL_FILTERS = ["all", ...CHANNELS] as const;
export const STATUS_FILTERS = ["all", "message", "ticketed", "resolved"] as const;
export const SORT_KEYS = [
  "newest",
  "oldest",
  "priority",
  "status",
  "subject",
] as const;
export const SORT_DIRECTIONS = ["asc", "desc"] as const;

export type ChannelFilter = (typeof CHANNEL_FILTERS)[number];
export type StatusFilter = (typeof STATUS_FILTERS)[number];
export type SortKey = (typeof SORT_KEYS)[number];
export type SortDirection = (typeof SORT_DIRECTIONS)[number];

export type QueueSearchParams = Record<string, string | string[] | undefined>;

export interface QueueQuery {
  channel: ChannelFilter;
  status: StatusFilter;
  sort: SortKey;
  direction: SortDirection;
  selectedId: string | null;
}

export interface Option<T> {
  value: T;
  label: string;
}

export interface SortOption extends Option<SortKey> {
  direction: SortDirection;
}

export const CHANNEL_FILTER_OPTIONS: Option<ChannelFilter>[] = [
  { value: "all", label: "All Channels" },
  ...CHANNELS.map((channel) => ({ value: channel, label: channel })),
];

export const STATUS_FILTER_OPTIONS: Option<StatusFilter>[] = [
  { value: "all", label: "All statuses" },
  { value: "message", label: "Message" },
  { value: "ticketed", label: "Ticketed" },
  { value: "resolved", label: "Resolved" },
];

export const SORT_OPTIONS: SortOption[] = [
  { value: "newest", label: "Newest first", direction: "desc" },
  { value: "oldest", label: "Oldest first", direction: "asc" },
  { value: "priority", label: "Priority", direction: "asc" },
  { value: "status", label: "Status", direction: "asc" },
  { value: "subject", label: "Subject A-Z", direction: "asc" },
];

export const DEFAULT_QUEUE_QUERY: QueueQuery = {
  channel: "all",
  status: "all",
  sort: "newest",
  direction: "desc",
  selectedId: null,
};

const queueQuerySchema = z.object({
  channel: z.enum(CHANNEL_FILTERS).catch("all"),
  status: z.enum(STATUS_FILTERS).catch("all"),
  sort: z.enum(SORT_KEYS).catch("newest"),
  direction: z.enum(SORT_DIRECTIONS).nullish().catch(null),
  msg: z
    .string()
    .trim()
    .min(1)
    .nullish()
    .transform((value) => value ?? null)
    .catch(null),
});

const PRIORITY_RANK: Record<TicketPriority, number> = {
  urgent: 0,
  queued: 1,
};

const STATUS_RANK: Record<TicketStatus, number> = {
  message: 0,
  ticketed: 1,
  resolved: 2,
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value.at(0) : value;
}

function timestamp(ticket: TicketWithStaff): number {
  const time = new Date(ticket.created_at).getTime();
  return Number.isNaN(time) ? 0 : time;
}

function compareBySortKey(
  left: TicketWithStaff,
  right: TicketWithStaff,
  sort: SortKey,
): number {
  if (sort === "priority") {
    return PRIORITY_RANK[left.priority] - PRIORITY_RANK[right.priority];
  }

  if (sort === "status") {
    return STATUS_RANK[left.status] - STATUS_RANK[right.status];
  }

  if (sort === "subject") {
    return left.subject.localeCompare(right.subject);
  }

  return timestamp(left) - timestamp(right);
}

export function defaultDirectionFor(sort: SortKey): SortDirection {
  const option = SORT_OPTIONS.find((candidate) => candidate.value === sort);
  return option ? option.direction : "desc";
}

export function flipDirection(direction: SortDirection): SortDirection {
  return direction === "asc" ? "desc" : "asc";
}

export function parseQueueQuery(params: QueueSearchParams): QueueQuery {
  const parsed = queueQuerySchema.safeParse({
    channel: firstValue(params.channel),
    status: firstValue(params.status),
    sort: firstValue(params.sort),
    direction: firstValue(params.direction),
    msg: firstValue(params.msg),
  });

  if (!parsed.success) {
    return DEFAULT_QUEUE_QUERY;
  }

  return {
    channel: parsed.data.channel,
    status: parsed.data.status,
    sort: parsed.data.sort,
    direction: parsed.data.direction ?? defaultDirectionFor(parsed.data.sort),
    selectedId: parsed.data.msg,
  };
}

export function filterTickets(
  tickets: TicketWithStaff[],
  query: QueueQuery,
): TicketWithStaff[] {
  return tickets.filter((ticket) => {
    const channelMatches =
      query.channel === "all" || ticket.channel === query.channel;
    const statusMatches =
      query.status === "all" || ticket.status === query.status;

    return channelMatches && statusMatches;
  });
}

export function sortTickets(
  tickets: TicketWithStaff[],
  sort: SortKey,
  direction: SortDirection,
): TicketWithStaff[] {
  const factor = direction === "asc" ? 1 : -1;

  return [...tickets].sort((left, right) => {
    const delta = compareBySortKey(left, right, sort);

    if (delta !== 0) {
      return delta * factor;
    }

    return left.msg_code.localeCompare(right.msg_code);
  });
}

export function applyQueueQuery(
  tickets: TicketWithStaff[],
  query: QueueQuery,
): TicketWithStaff[] {
  return sortTickets(filterTickets(tickets, query), query.sort, query.direction);
}

export function buildQueueHref(
  query: QueueQuery,
  overrides: Partial<QueueQuery> = {},
): string {
  const next: QueueQuery = { ...query, ...overrides };
  const params = new URLSearchParams();

  if (next.channel !== DEFAULT_QUEUE_QUERY.channel) {
    params.set("channel", next.channel);
  }

  if (next.status !== DEFAULT_QUEUE_QUERY.status) {
    params.set("status", next.status);
  }

  if (next.sort !== DEFAULT_QUEUE_QUERY.sort) {
    params.set("sort", next.sort);
  }

  if (next.direction !== defaultDirectionFor(next.sort)) {
    params.set("direction", next.direction);
  }

  if (next.selectedId) {
    params.set("msg", next.selectedId);
  }

  const queryString = params.toString();

  return queryString === "" ? QUEUE_ROUTE : `${QUEUE_ROUTE}?${queryString}`;
}
