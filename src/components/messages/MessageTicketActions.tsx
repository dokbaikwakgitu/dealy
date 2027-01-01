"use client";

import { CheckIcon, TicketIcon } from "lucide-react";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { convertToTicket, updateTicketStatus } from "@/lib/actions";
import type { Ticket } from "@/types";

type PendingAction = "convert" | "resolve";

interface MessageTicketActionsProps {
  ticket: Pick<Ticket, "id" | "status">;
}

export function MessageTicketActions({ ticket }: MessageTicketActionsProps) {
  const [error, setError] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [isPending, startTransition] = useTransition();

  if (ticket.status === "resolved") {
    return null;
  }

  function run(action: PendingAction) {
    setError(null);
    setPendingAction(action);

    startTransition(async () => {
      try {
        const result =
          action === "convert"
            ? await convertToTicket(ticket.id)
            : await updateTicketStatus({
                ticket_id: ticket.id,
                status: "resolved",
              });

        if (!result.success) {
          setError(result.error ?? "The ticket could not be updated.");
        }
      } catch (caughtError) {
        console.error("Failed to update ticket:", caughtError);
        setError("The ticket could not be updated.");
      } finally {
        setPendingAction(null);
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        {ticket.status === "message" ? (
          <Button
            type="button"
            disabled={isPending}
            onClick={() => run("convert")}
          >
            <TicketIcon />
            {pendingAction === "convert" ? "Converting..." : "Convert to Ticket"}
          </Button>
        ) : null}

        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => run("resolve")}
        >
          <CheckIcon />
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
