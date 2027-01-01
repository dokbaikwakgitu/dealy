"use client";

import { useState, useTransition } from "react";

import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { convertToTicket, resolveTicket } from "@/lib/actions";
import type { Ticket } from "@/types";

type PendingAction = "convert" | "resolve" | null;

interface TicketStatusActionsProps {
  ticket: Pick<Ticket, "id" | "status">;
}

export function TicketStatusActions({ ticket }: TicketStatusActionsProps) {
  const [error, setError] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [isPending, startTransition] = useTransition();

  if (ticket.status === "resolved") {
    return null;
  }

  function run(action: PendingAction) {
    if (action === null) {
      return;
    }

    setError(null);
    setPendingAction(action);

    startTransition(async () => {
      try {
        const result =
          action === "convert"
            ? await convertToTicket(ticket.id)
            : await resolveTicket(ticket.id);

        if (!result.success) {
          setError(result.error ?? "Ticket could not be updated.");
        }
      } catch (caughtError) {
        console.error("Failed to update ticket:", caughtError);
        setError("Ticket could not be updated.");
      } finally {
        setPendingAction(null);
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <div className="flex items-center gap-2">
        {ticket.status === "message" ? (
          <Button
            type="button"
            size="sm"
            disabled={isPending}
            onClick={() => run("convert")}
          >
            <Icon name="ticket" className="h-3.5 w-3.5" />
            {pendingAction === "convert" ? "Creating..." : "Create ticket"}
          </Button>
        ) : null}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => run("resolve")}
        >
          <Icon name="check" className="h-3.5 w-3.5" />
          {pendingAction === "resolve" ? "Resolving..." : "Resolve"}
        </Button>
      </div>

      {error ? (
        <p role="alert" className="text-xs font-semibold text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
