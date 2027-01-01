import { supabase } from "./supabase";
import type { Ticket, Asset } from "@/types";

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
