import { supabase } from "./supabase";
import type { Ticket, TicketWithStaff, Asset } from "@/types";

const TICKET_WITH_STAFF_SELECT =
  "id, msg_code, ticket_code, channel, subject, body, priority, status, requester_id, assignee_id, created_at, requester:staff!tickets_requester_id_fkey(id, staff_id, full_name, email), assignee:staff!tickets_assignee_id_fkey(id, staff_id, full_name, email)";

export async function getTickets(): Promise<Ticket[]> {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {  
    console.error("Failed to fetch tickets:", error);
    throw new Error("Tickets could not be loaded");
  }

  return data as Ticket[];
}

export async function getTicketsWithStaff(): Promise<TicketWithStaff[]> {
  const { data, error } = await supabase
    .from("tickets")
    .select(TICKET_WITH_STAFF_SELECT)
    .order("created_at", { ascending: false })
    .returns<TicketWithStaff[]>();

  if (error) {
    console.error("Failed to fetch tickets with staff:", error);
    throw new Error("The message queue could not be loaded");
  }

  return data;
}

export async function getTicketById(id: string): Promise<Ticket | null> {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(`Failed to fetch ticket ${id}:`, error);
    return null;
  }

  return data as Ticket;
}

export async function getAssets(): Promise<Asset[]> {
  const { data, error } = await supabase
    .from("assets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch assets:", error);
    throw new Error("Assets could not be loaded");
  }

  return data as Asset[];
}
