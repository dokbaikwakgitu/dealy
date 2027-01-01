"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { supabase } from "@/lib/supabase";
import type { TicketChannel, TicketPriority, TicketStatus } from "@/types";

const TICKET_COLUMNS = "id, status, msg_code, ticket_code";

export interface TicketCodes {
  id: string;
  status: TicketStatus;
  msg_code: string;
  ticket_code: string | null;
}

export interface TicketActionResult {
  success: boolean;
  error?: string;
  ticket?: TicketCodes;
}

const createTicketSchema = z.object({
  channel: z.enum(["Slack", "Email", "Walk-up"], {
    error: "Channel must be Slack, Email, or Walk-up.",
  }),
  subject: z
    .string({ error: "Subject is required." })
    .trim()
    .min(1, "Subject is required."),
  body: z
    .string({ error: "Body is required." })
    .trim()
    .min(1, "Body is required."),
  priority: z
    .enum(["queued", "urgent"], { error: "Priority must be queued or urgent." })
    .nullish()
    .transform((value) => value ?? "queued"),
  status: z
    .enum(["message", "ticketed"], {
      error: "New items can only start as message or ticketed.",
    })
    .nullish()
    .transform((value) => value ?? "message"),
  requester_id: z.uuid("Requester must be a valid staff UUID."),
  assignee_id: z
    .uuid("Assignee must be a valid staff UUID.")
    .nullish()
    .transform((value) => value ?? null),
});

export type CreateTicketInput = z.input<typeof createTicketSchema>;

const updateTicketStatusSchema = z.object({
  ticket_id: z.uuid("Ticket id must be a valid UUID."),
  status: z.enum(["message", "ticketed", "resolved"], {
    error: "Status must be message, ticketed, or resolved.",
  }),
});

export type UpdateTicketStatusInput = z.input<typeof updateTicketStatusSchema>;

interface TicketInsert {
  channel: TicketChannel;
  subject: string;
  body: string;
  priority: TicketPriority;
  status: TicketStatus;
  requester_id: string;
  assignee_id: string | null;
}

const ALLOWED_TRANSITIONS: Record<TicketStatus, readonly TicketStatus[]> = {
  message: ["ticketed", "resolved"],
  ticketed: ["resolved"],
  resolved: [],
};

function revalidateTicketViews() {
  revalidatePath("/");
  revalidatePath("/messages");
}

function toClientError(code: string | undefined, fallback: string): string {
  if (code === "23502") {
    return "A ticket code could not be generated. Apply the ticket code migrations and try again.";
  }
  if (code === "23505") {
    return "That ticket code is already in use. Please try again.";
  }
  if (code === "23503") {
    return "Requester or assignee does not match an existing staff member.";
  }
  if (code === "23514") {
    return "Ticket values do not match the allowed options.";
  }
  if (code === "22P02") {
    return "That ticket reference is not valid.";
  }
  return fallback;
}

export async function createTicket(
  input: CreateTicketInput,
): Promise<TicketActionResult> {
  const parsed = createTicketSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid ticket payload.",
    };
  }

  const payload: TicketInsert = { ...parsed.data };

  try {
    const { data, error } = await supabase
      .from("tickets")
      .insert(payload)
      .select(TICKET_COLUMNS)
      .single<TicketCodes>();

    if (error) {
      console.error("Failed to create ticket:", error.code, error.message);
      return {
        success: false,
        error: toClientError(error.code, "Ticket could not be created."),
      };
    }

    revalidateTicketViews();
    return { success: true, ticket: data };
  } catch (err) {
    console.error("Failed to create ticket:", err);
    return { success: false, error: "Ticket could not be created." };
  }
}

export async function updateTicketStatus(
  input: UpdateTicketStatusInput,
): Promise<TicketActionResult> {
  const parsed = updateTicketStatusSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid status update.",
    };
  }

  const { ticket_id, status } = parsed.data;

  try {
    const { data: current, error: readError } = await supabase
      .from("tickets")
      .select(TICKET_COLUMNS)
      .eq("id", ticket_id)
      .maybeSingle<TicketCodes>();

    if (readError) {
      console.error(
        "Failed to load ticket:",
        readError.code,
        readError.message,
      );
      return {
        success: false,
        error: toClientError(readError.code, "Ticket could not be loaded."),
      };
    }

    if (!current) {
      return { success: false, error: "Ticket was not found." };
    }

    if (current.status === status) {
      return { success: true, ticket: current };
    }

    if (!ALLOWED_TRANSITIONS[current.status].includes(status)) {
      return {
        success: false,
        error: `A ${current.status} item cannot move to ${status}.`,
      };
    }

    const { data: updated, error: updateError } = await supabase
      .from("tickets")
      .update({ status })
      .eq("id", ticket_id)
      .select(TICKET_COLUMNS)
      .single<TicketCodes>();

    if (updateError) {
      console.error(
        "Failed to update ticket status:",
        updateError.code,
        updateError.message,
      );
      return {
        success: false,
        error: toClientError(updateError.code, "Ticket could not be updated."),
      };
    }

    revalidateTicketViews();
    return { success: true, ticket: updated };
  } catch (err) {
    console.error("Failed to update ticket status:", err);
    return { success: false, error: "Ticket could not be updated." };
  }
}

export async function convertToTicket(
  ticketId: string,
): Promise<TicketActionResult> {
  return updateTicketStatus({ ticket_id: ticketId, status: "ticketed" });
}

export async function resolveTicket(
  ticketId: string,
): Promise<TicketActionResult> {
  return updateTicketStatus({ ticket_id: ticketId, status: "resolved" });
}
