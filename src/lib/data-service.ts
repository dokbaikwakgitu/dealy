import { supabase } from "./supabase";
import type {
  Ticket,
  TicketWithStaff,
  StaffDirectoryEntry,
  Asset,
} from "@/types";

const STAFF_DIRECTORY_SELECT =
  "id, staff_id, full_name, email, role, department, created_at, assigned_assets:assets!assets_assigned_staff_id_fkey(asset_tag)";

interface StaffDirectoryRow {
  id: string;
  staff_id: string;
  full_name: string;
  email: string;
  role: StaffDirectoryEntry["role"];
  department: string;
  created_at: string;
  assigned_assets: { asset_tag: string }[];
}

export async function getStaffDirectory(): Promise<StaffDirectoryEntry[]> {
  const { data, error } = await supabase
    .from("staff")
    .select(STAFF_DIRECTORY_SELECT)
    .order("full_name", { ascending: true })
    .returns<StaffDirectoryRow[]>();

  if (error) {
    console.error("Failed to fetch the staff directory:", error);
    throw new Error("The staff directory could not be loaded");
  }

  return data.map((row) => ({
    ...row,
    assigned_assets: row.assigned_assets
      .map((asset) => asset.asset_tag)
      .sort((left, right) => left.localeCompare(right)),
  }));
}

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
