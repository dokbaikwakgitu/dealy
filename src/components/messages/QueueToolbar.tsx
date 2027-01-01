"use client";

import { ArrowDownWideNarrowIcon, ArrowUpNarrowWideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueueNavigation } from "@/hooks/use-queue-navigation";
import {
  SORT_OPTIONS,
  STATUS_FILTER_OPTIONS,
  defaultDirectionFor,
  flipDirection,
  type QueueQuery,
  type SortKey,
  type StatusFilter,
} from "@/lib/queue-params";

const LABEL_CLASS = "text-xs font-semibold text-on-surface-variant";

interface QueueToolbarProps {
  query: QueueQuery;
}

export function QueueToolbar({ query }: QueueToolbarProps) {
  const { isPending, navigate } = useQueueNavigation(query);
  const directionIcon =
    query.direction === "asc" ? (
      <ArrowUpNarrowWideIcon />
    ) : (
      <ArrowDownWideNarrowIcon />
    );

  function selectStatus(status: StatusFilter) {
    if (status === query.status) {
      return;
    }

    navigate({ status, selectedId: null });
  }

  function selectSort(sort: SortKey) {
    if (sort === query.sort) {
      return;
    }

    navigate({ sort, direction: defaultDirectionFor(sort) });
  }

  function toggleDirection() {
    navigate({ direction: flipDirection(query.direction) });
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor="queue-status" className={LABEL_CLASS}>
          Status
        </Label>
        <Select
          value={query.status}
          onValueChange={(value) => selectStatus(value as StatusFilter)}
          disabled={isPending}
        >
          <SelectTrigger id="queue-status" className="w-[10rem]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor="queue-sort" className={LABEL_CLASS}>
          Sort by
        </Label>
        <Select
          value={query.sort}
          onValueChange={(value) => selectSort(value as SortKey)}
          disabled={isPending}
        >
          <SelectTrigger id="queue-sort" className="w-[11rem]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={
          query.direction === "asc"
            ? "Sort descending"
            : "Sort ascending"
        }
        title={
          query.direction === "asc"
            ? "Sort descending"
            : "Sort ascending"
        }
        disabled={isPending}
        onClick={toggleDirection}
      >
        {directionIcon}
      </Button>
    </div>
  );
}
