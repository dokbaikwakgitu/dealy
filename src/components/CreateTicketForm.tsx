"use client";

import { useState, useTransition, type SubmitEvent } from "react";
import { PlusIcon, TriangleAlertIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createTicket, type CreateTicketInput } from "@/lib/actions";
import {
  CHANNELS,
  CREATE_STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "@/lib/constants";
import type {
  NewTicketStatus,
  Staff,
  TicketChannel,
  TicketPriority,
} from "@/types";

interface TicketFormValues {
  channel: TicketChannel;
  subject: string;
  body: string;
  priority: TicketPriority;
  status: NewTicketStatus;
  requester_id: string;
  assignee_id: string;
}

const EMPTY_FORM_VALUES: TicketFormValues = {
  channel: "Slack",
  subject: "",
  body: "",
  priority: "queued",
  status: "message",
  requester_id: "",
  assignee_id: "",
};

const UNASSIGNED_VALUE = "unassigned";

interface CreateTicketFormProps {
  staff: Staff[];
  onCancel: () => void;
  onCreated: () => void;
}

export function CreateTicketForm({
  staff,
  onCancel,
  onCreated,
}: CreateTicketFormProps) {
  const [values, setValues] = useState(EMPTY_FORM_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function setFieldValue<K extends keyof TicketFormValues>(//revise back this things 31/12/2026
    field: K,
    value: TicketFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: CreateTicketInput = {
      channel: values.channel,
      subject: values.subject,
      body: values.body,
      priority: values.priority,
      status: values.status,
      requester_id: values.requester_id,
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
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-6">
          <Label
            htmlFor="ticket-subject"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Subject
          </Label>
          <Input
            id="ticket-subject"
            name="subject"
            value={values.subject}
            onChange={(event) => setFieldValue("subject", event.target.value)}
            placeholder="Printer on level 2 jammed again"
            autoComplete="off"
            autoFocus
            aria-required="true"
            disabled={isPending}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-6">
          <Label
            htmlFor="ticket-body"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Body
          </Label>
          <Textarea
            id="ticket-body"
            name="body"
            value={values.body}
            onChange={(event) => setFieldValue("body", event.target.value)}
            placeholder="What the requester reported, including any asset tags or error messages."
            rows={4}
            aria-required="true"
            disabled={isPending}
            className="resize-y"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label
            htmlFor="ticket-channel"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Channel
          </Label>
          <Select
            value={values.channel}
            onValueChange={(value) =>
              setFieldValue("channel", value as TicketChannel)
            }
            disabled={isPending}
          >
            <SelectTrigger id="ticket-channel" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CHANNELS.map((channel) => (
                <SelectItem key={channel} value={channel}>
                  {channel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label
            htmlFor="ticket-priority"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Priority
          </Label>
          <Select
            value={values.priority}
            onValueChange={(value) =>
              setFieldValue("priority", value as TicketPriority)
            }
            disabled={isPending}
          >
            <SelectTrigger id="ticket-priority" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRIORITY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label
            htmlFor="ticket-status"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Status
          </Label>
          <Select
            value={values.status}
            onValueChange={(value) =>
              setFieldValue("status", value as NewTicketStatus)
            }
            disabled={isPending}
          >
            <SelectTrigger id="ticket-status" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CREATE_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-on-surface-variant">
            MSG- and TKT- codes are generated automatically.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-3">
          <Label
            htmlFor="ticket-requester"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Requester
          </Label>
          <Select
            value={values.requester_id}
            onValueChange={(value) => setFieldValue("requester_id", value)}
            disabled={isPending}
          >
            <SelectTrigger
              id="ticket-requester"
              className="w-full"
              aria-required="true"
            >
              <SelectValue placeholder="Select a staff member" />
            </SelectTrigger>
            <SelectContent>
              {staff.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.full_name} · {member.staff_id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-3">
          <Label
            htmlFor="ticket-assignee"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Assignee{" "}
            <span className="font-normal text-outline">(optional)</span>
          </Label>
          <Select
            value={
              values.assignee_id === "" ? UNASSIGNED_VALUE : values.assignee_id
            }
            onValueChange={(value) =>
              setFieldValue(
                "assignee_id",
                value === UNASSIGNED_VALUE ? "" : value,
              )
            }
            disabled={isPending}
          >
            <SelectTrigger id="ticket-assignee" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={UNASSIGNED_VALUE}>Unassigned</SelectItem>
              {staff.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.full_name} · {member.role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {staff.length === 0 ? (
        <Alert>
          <AlertDescription>
            No staff records are available yet, so a requester cannot be
            selected.
          </AlertDescription>
        </Alert>
      ) : null}

      {error ? (
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>{error}</AlertTitle>
        </Alert>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          <PlusIcon data-icon="inline-start" />
          {isPending ? "Creating..." : "Create Ticket"}
        </Button>
      </DialogFooter>
    </form>
  );
}
