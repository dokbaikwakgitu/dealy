"use client";

import { useQueueNavigation } from "@/hooks/use-queue-navigation";
import {
  CHANNEL_FILTER_OPTIONS,
  type ChannelFilter,
  type QueueQuery,
} from "@/lib/queue-params";
import { cn } from "@/lib/utils";

const PILL_BASE =
  "inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const PILL_ACTIVE = "bg-primary text-on-primary";

const PILL_IDLE =
  "border border-outline-variant bg-surface-lowest text-on-surface-variant hover:bg-surface-low hover:text-on-surface";

interface ChannelFilterPillsProps {
  query: QueueQuery;
}

export function ChannelFilterPills({ query }: ChannelFilterPillsProps) {
  const { isPending, navigate } = useQueueNavigation(query);

  function selectChannel(channel: ChannelFilter) {
    if (channel === query.channel) {
      return;
    }

    navigate({ channel, selectedId: null });
  }

  return (
    <div
      role="group"
      aria-label="Filter queue by channel"
      className={cn(
        "flex flex-wrap items-center gap-1.5 transition-opacity duration-150 ease-out",
        isPending && "opacity-60",
      )}
    >
      {CHANNEL_FILTER_OPTIONS.map((option) => {
        const isActive = option.value === query.channel;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            disabled={isPending}
            onClick={() => selectChannel(option.value)}
            className={cn(PILL_BASE, isActive ? PILL_ACTIVE : PILL_IDLE)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
