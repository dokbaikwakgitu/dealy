import { cacheLife } from "next/cache";

import { supabase } from "@/lib/supabase";
import type { Staff } from "@/types";

export async function getStaff(): Promise<Staff[]> {
  "use cache";
  cacheLife("days");

  const { data, error } = await supabase
    .from("staff")
    .select("id, staff_id, full_name, email, role, department, created_at")
    .order("full_name", { ascending: true });

  if (error) {
    console.error("Failed to fetch staff:", error);
    throw new Error("Staff directory could not be loaded");
  }

  return data as Staff[];
}
