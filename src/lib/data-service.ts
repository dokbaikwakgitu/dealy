// Flow: If a Server Component asks for tickets -> query Supabase ordered by newest first -> if error, throw to Next.js error boundary; else return typed Ticket[] array.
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

// Flow: If a detail page asks for one ticket by ID -> query single row -> if not found or error, return null (or throw) so the page can show a 404.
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

// Flow: If a Server Component asks for assets -> query Supabase -> if error, throw; else return typed Asset[] array.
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
