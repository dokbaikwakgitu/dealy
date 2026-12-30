"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { Icon } from "@/components/Icon";
import { createTicket, type CreateTicketInput } from "@/lib/actions";
import type {
  Staff,
  TicketChannel,
  TicketPriority,
  TicketStatus,
} from "@/types";


const PRIMARY_BUTTON_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-control bg-primary px-4 py-2 text-[13px] font-semibold text-on-primary transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const SECONDARY_BUTTON_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-control border border-outline-variant bg-surface-lowest px-4 py-2 text-[13px] font-semibold text-on-surface-variant transition-colors duration-150 ease-out hover:bg-surface-low hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const FIELD_CLASS = "flex min-w-0 flex-col gap-1.5";

const LABEL_CLASS = "text-xs font-semibold text-on-surface-variant";

const OPTIONAL_CLASS = "font-normal text-outline";

const CONTROL_CLASS =
  "w-full rounded-control border border-outline-variant bg-surface-lowest px-3 py-2 text-sm font-normal text-on-surface transition-colors duration-150 ease-out placeholder:text-outline focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 disabled:cursor-not-allowed disabled:opacity-60";

const CHANNELS: TicketChannel[] = ["Slack", "Email", "Walk-up"];

// PriorityBadge labels "queued" as "Normal", so the picker uses the same wording as the dashboard.
const PRIORITY_OPTIONS: { value: TicketPriority; label: string }[] = [
  { value: "queued", label: "Normal" },
  { value: "urgent", label: "Urgent" },
];

const STATUS_OPTIONS: TicketStatus[] = ["Queued", "Ticketed", "Resolved"];

interface TicketFormValues {
  msg_code: string;
  ticket_code: string;
  channel: TicketChannel;
  subject: string;
  body: string;
  priority: TicketPriority;
  status: TicketStatus;
  requester_id: string;
  assignee_id: string;
}

const EMPTY_FORM_VALUES: TicketFormValues = {
  msg_code: "",
  ticket_code: "",
  channel: "Slack",
  subject: "",
  body: "",
  priority: "queued",
  status: "Queued",
  requester_id: "",
  assignee_id: "",
};

interface CreateTicketModalProps {
  staff: Staff[];
}

export function CreateTicketModal({ staff }: CreateTicketModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Flow: Mirror the open state onto the native dialog (top layer, focus trap, Esc handling).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openModal() {
    const dialog = dialogRef.current;

    // Open before the form mounts so the browser accepts the field autofocus.
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={PRIMARY_BUTTON_CLASS}
      >
        <Icon name="plus" className="h-4 w-4" />
        New Ticket
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={isOpen ? titleId : undefined}
        onClose={closeModal}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeModal();
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-card border border-outline-variant bg-surface-lowest p-0 text-on-surface shadow-card backdrop:bg-on-surface/50"
      >
        {isOpen ? (
          <CreateTicketForm
            titleId={titleId}
            staff={staff}
            onCancel={closeModal}
            onCreated={closeModal}
          />
        ) : null}
      </dialog>
    </>
  );
}

interface CreateTicketFormProps {
  titleId: string;
  staff: Staff[];
  onCancel: () => void;
  onCreated: () => void;
}

function CreateTicketForm({
  titleId,
  staff,
  onCancel,
  onCreated,
}: CreateTicketFormProps) {
  const [values, setValues] = useState<TicketFormValues>(EMPTY_FORM_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const field = event.target.name as keyof TicketFormValues;
    const nextValue = event.target.value;

    setValues((previous) => ({ ...previous, [field]: nextValue }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: CreateTicketInput = {
      msg_code: values.msg_code,
      ticket_code: values.ticket_code,
      channel: values.channel,
      subject: values.subject,
      body: values.body,
      priority: values.priority,
      status: values.status,
      requester_id: values.requester_id,
      // assignee_id only accepts a staff UUID or null, never an empty string.
      assignee_id: values.assignee_id === "" ? null : values.assignee_id,
    };

    setError(null);

    startTransition(async () => {
      try {
        const result = await createTicket(input);

        if (!result.success) {
          setError(result.error ?? "Ticket could not be created.");
          return;
        }

        // Batch the reset/close with the revalidatePath("/") refresh from the action.
        startTransition(() => {
          setValues(EMPTY_FORM_VALUES);
          onCreated();
        });
      } catch (caughtError) {
        console.error("Failed to create ticket:", caughtError);
        setError("Ticket could not be created.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-outline-variant px-6 py-5">
        <div className="flex flex-col gap-1">
          <h2
            id={titleId}
            className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface"
          >
            New Ticket
          </h2>
          <p className="text-xs text-on-surface-variant">
            Log an incoming message and route it to the right queue.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          aria-label="Close new ticket form"
          className="-m-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-colors duration-150 ease-out hover:bg-surface-low hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon name="x" className="h-4 w-4" />
        </button>
      </header>

      <div className="flex flex-col gap-5 px-6 py-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          <label className={`${FIELD_CLASS} sm:col-span-3`}>
            <span className={LABEL_CLASS}>Message code</span>
            <input
              type="text"
              name="msg_code"
              value={values.msg_code}
              onChange={handleFieldChange}
              placeholder="MSG-401"
              autoComplete="off"
              autoFocus
              aria-required="true"
              disabled={isPending}
              className={`${CONTROL_CLASS} font-mono`}
            />
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-3`}>
            <span className={LABEL_CLASS}>
              Ticket code <span className={OPTIONAL_CLASS}>(optional)</span>
            </span>
            <input
              type="text"
              name="ticket_code"
              value={values.ticket_code}
              onChange={handleFieldChange}
              placeholder="TKT-1088"
              autoComplete="off"
              disabled={isPending}
              className={`${CONTROL_CLASS} font-mono`}
            />
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-6`}>
            <span className={LABEL_CLASS}>Subject</span>
            <input
              type="text"
              name="subject"
              value={values.subject}
              onChange={handleFieldChange}
              placeholder="Printer on level 2 jammed again"
              autoComplete="off"
              aria-required="true"
              disabled={isPending}
              className={CONTROL_CLASS}
            />
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-6`}>
            <span className={LABEL_CLASS}>Body</span>
            <textarea
              name="body"
              value={values.body}
              onChange={handleFieldChange}
              placeholder="What the requester reported, including any asset tags or error messages."
              rows={4}
              aria-required="true"
              disabled={isPending}
              className={`${CONTROL_CLASS} resize-y`}
            />
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-2`}>
            <span className={LABEL_CLASS}>Channel</span>
            <select
              name="channel"
              value={values.channel}
              onChange={handleFieldChange}
              disabled={isPending}
              className={CONTROL_CLASS}
            >
              {CHANNELS.map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-2`}>
            <span className={LABEL_CLASS}>Priority</span>
            <select
              name="priority"
              value={values.priority}
              onChange={handleFieldChange}
              disabled={isPending}
              className={CONTROL_CLASS}
            >
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-2`}>
            <span className={LABEL_CLASS}>Status</span>
            <select
              name="status"
              value={values.status}
              onChange={handleFieldChange}
              disabled={isPending}
              className={CONTROL_CLASS}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-3`}>
            <span className={LABEL_CLASS}>Requester</span>
            <select
              name="requester_id"
              value={values.requester_id}
              onChange={handleFieldChange}
              aria-required="true"
              disabled={isPending}
              className={CONTROL_CLASS}
            >
              <option value="">Select a staff member</option>
              {staff.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.full_name} · {member.staff_id}
                </option>
              ))}
            </select>
          </label>

          <label className={`${FIELD_CLASS} sm:col-span-3`}>
            <span className={LABEL_CLASS}>
              Assignee <span className={OPTIONAL_CLASS}>(optional)</span>
            </span>
            <select
              name="assignee_id"
              value={values.assignee_id}
              onChange={handleFieldChange}
              disabled={isPending}
              className={CONTROL_CLASS}
            >
              <option value="">Unassigned</option>
              {staff.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.full_name} · {member.role}
                </option>
              ))}
            </select>
          </label>
        </div>

        {staff.length === 0 ? (
          <p className="rounded-control bg-surface-low px-3 py-2 text-xs text-on-surface-variant">
            No staff records are available yet, so a requester cannot be
            selected.
          </p>
        ) : null}

        {error ? (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-control bg-error-container px-3 py-2 text-[13px] font-medium text-on-error-container"
          >
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        ) : null}
      </div>

      <footer className="flex flex-col-reverse gap-2 border-t border-outline-variant bg-surface-low/60 px-6 py-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className={SECONDARY_BUTTON_CLASS}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className={PRIMARY_BUTTON_CLASS}
        >
          <Icon name="plus" className="h-4 w-4" />
          {isPending ? "Creating..." : "Create Ticket"}
        </button>
      </footer>
    </form>
  );
}
