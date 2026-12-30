"use server";

// Flow: Client submits ticket fields -> Zod safeParse validates them against the public.tickets constraints -> row inserted via Supabase -> revalidate "/" -> { success, error? } returned to the caller.
// All writes live here; reads stay in data-service.ts.

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { supabase } from "@/lib/supabase";

// Mirrors the CHECK constraints, nullability, and defaults of public.tickets.
// Kept module-private: a "use server" file may only export async functions at runtime.
const createTicketSchema = z.object({
  msg_code: z
    .string({ error: "Message code (msg_code) is required." })
    .trim()
    .min(1, "Message code (msg_code) is required."),
  ticket_code: z
    .string({ error: "Ticket code (ticket_code) must be text." })
    .nullish()
    .transform((value) => {
      const trimmed = value?.trim() ?? "";
      return trimmed === "" ? null : trimmed;
    }),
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
    .transform((value) => value ?? "queued"), // column default
  status: z
    .enum(["Queued", "Ticketed", "Resolved"], {
      error: "Status must be Queued, Ticketed, or Resolved.",
    })
    .nullish()
    .transform((value) => value ?? "Queued"), // column default
  requester_id: z.uuid("Requester must be a valid staff UUID."),
  assignee_id: z
    .uuid("Assignee must be a valid staff UUID.")
    .nullish()
    .transform((value) => value ?? null),
});

export type CreateTicketInput = z.input<typeof createTicketSchema>;

export interface CreateTicketResult {
  success: boolean;
  error?: string;
}

export async function createTicket(
  input: CreateTicketInput,
): Promise<CreateTicketResult> {
  // Server Actions are a public endpoint, so validate the payload before it reaches the database.
  const parsed = createTicketSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid ticket payload.",
    };
  }

  const ticket = parsed.data;

  try {
    const { error } = await supabase.from("tickets").insert({
      msg_code: ticket.msg_code,
      ticket_code: ticket.ticket_code,
      channel: ticket.channel,
      subject: ticket.subject,
      body: ticket.body,
      priority: ticket.priority,
      status: ticket.status,
      requester_id: ticket.requester_id,
      assignee_id: ticket.assignee_id,
    });

    if (error) {
      console.error("Failed to create ticket:", error.code, error.message);

      // tickets_msg_code_key / tickets_ticket_code_key
      if (error.code === "23505") {
        return {
          success: false,
          error:
            "A ticket with this message code or ticket code already exists.",
        };
      }
      // tickets_requester_id_fkey / tickets_assignee_id_fkey
      if (error.code === "23503") {
        return {
          success: false,
          error:
            "Requester or assignee does not match an existing staff member.",
        };
      }
      // tickets_channel_check / tickets_priority_check / tickets_status_check
      if (error.code === "23514") {
        return {
          success: false,
          error: "Ticket values do not match the allowed options.",
        };
      }
      return { success: false, error: "Ticket could not be created." };
    }
  } catch (err) {
    console.error("Failed to create ticket:", err);
    return { success: false, error: "Ticket could not be created." };
  }

  revalidatePath("/");
  return { success: true };
}
