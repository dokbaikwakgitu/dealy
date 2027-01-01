import { PriorityBadge, StatusBadge } from "@/components/dashboard/TicketBadges";
import { MessageTicketActions } from "@/components/messages/MessageTicketActions";
import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { TicketWithStaff } from "@/types";

interface InspectorField {
  label: string;
  value: string;
  mono?: boolean;
  emphasis?: boolean;
}

const FIELD_LABEL_CLASS =
  "text-xs font-semibold uppercase tracking-wide text-on-surface-variant";

const VALUE_CLASS =
  "mt-1 break-words text-[15px] font-semibold leading-snug text-on-surface";

const EMPTY_VALUE = "—";

interface MessageInspectorProps {
  ticket: TicketWithStaff | null;
}

function conversionNote(ticket: TicketWithStaff): string {
  if (ticket.status === "resolved") {
    return ticket.ticket_code
      ? `This request is resolved under ${ticket.ticket_code}.`
      : "This request is resolved.";
  }

  if (ticket.status === "ticketed") {
    return ticket.ticket_code
      ? `Tracked as ${ticket.ticket_code}. Resolve it once the requester confirms the fix.`
      : "Tracked as a ticket. Resolve it once the requester confirms the fix.";
  }

  return "Converting assigns a TKT- code and moves the message into the ticket workflow.";
}

export function MessageInspector({ ticket }: MessageInspectorProps) {
  if (!ticket) {
    return (
      <section
        aria-label="Message inspector and ticket conversion"
        className="flex flex-col rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card"
      >
        <div className="flex flex-col items-center justify-center gap-1 rounded-control border border-dashed border-outline-variant bg-surface-low px-4 py-16 text-center">
          <p className="text-sm font-semibold text-on-surface">
            No message selected
          </p>
          <p className="text-xs text-on-surface-variant">
            Every message has been triaged, or the queue is empty.
          </p>
        </div>
      </section>
    );
  }

  const fields: InspectorField[] = [
    {
      label: "Requester",
      value: ticket.requester ? ticket.requester.full_name : "Unknown requester",
    },
    {
      label: "Staff ID Number",
      value: ticket.requester ? ticket.requester.staff_id : EMPTY_VALUE,
      mono: true,
      emphasis: true,
    },
    {
      label: "Company Email",
      value: ticket.requester ? ticket.requester.email : EMPTY_VALUE,
      mono: true,
    },
    {
      label: "Assignee",
      value: ticket.assignee
        ? `${ticket.assignee.full_name} (${ticket.assignee.staff_id})`
        : "Unassigned",
    },
    { label: "Channel", value: ticket.channel },
    {
      label: "Ticket Code",
      value: ticket.ticket_code ?? "Not assigned",
      mono: true,
    },
  ];

  return (
    <section
      aria-label="Message inspector and ticket conversion"
      className="flex flex-col gap-5 rounded-card border border-outline-variant bg-surface-lowest p-6 shadow-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[13px] font-medium text-primary">
              {ticket.msg_code}
            </span>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <h2 className="text-balance font-display text-2xl font-bold leading-8 tracking-tight text-on-surface">
            {ticket.subject}
          </h2>
        </div>
        <span className="shrink-0 font-mono text-xs tabular-nums text-on-surface-variant">
          {formatRelativeTime(ticket.created_at)} · {ticket.channel}
        </span>
      </header>

      <dl className="grid grid-cols-1 gap-4 rounded-control border border-outline-variant bg-surface-low p-4 sm:grid-cols-3">
        {fields.map((field) => (
          <div key={field.label} className="min-w-0">
            <dt className={FIELD_LABEL_CLASS}>{field.label}</dt>
            <dd
              className={cn(
                VALUE_CLASS,
                field.mono && "font-mono text-[13px] font-medium",
                field.emphasis && "text-primary",
              )}
            >
              {field.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-[13px] font-semibold text-on-surface">
          Message Content
        </h3>
        <p className="text-pretty text-sm leading-relaxed text-on-surface-variant">
          {ticket.body}
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-outline-variant pt-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="max-w-md text-xs text-on-surface-variant">
            {conversionNote(ticket)}
          </p>
          <MessageTicketActions
            ticket={{ id: ticket.id, status: ticket.status }}
          />
        </div>
      </div>
    </section>
  );
}
