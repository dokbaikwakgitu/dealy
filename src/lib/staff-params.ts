import { z } from "zod";

import type { StaffDirectoryEntry } from "@/types";

export const STAFF_ROUTE = "/staff";

export type StaffSearchParams = Record<string, string | string[] | undefined>;

export interface StaffQuery {
  search: string;
}

export const DEFAULT_STAFF_QUERY: StaffQuery = { search: "" };

const staffQuerySchema = z.object({
  q: z.string().trim().max(120).catch(""),
});

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value.at(0) : value;
}

export function parseStaffQuery(params: StaffSearchParams): StaffQuery {
  const parsed = staffQuerySchema.safeParse({ q: firstValue(params.q) });

  if (!parsed.success) {
    return DEFAULT_STAFF_QUERY;
  }

  return { search: parsed.data.q };
}

export function filterStaff(
  staff: StaffDirectoryEntry[],
  search: string,
): StaffDirectoryEntry[] {
  const needle = search.trim().toLowerCase();

  if (needle === "") {
    return staff;
  }

  return staff.filter((member) =>
    [member.staff_id, member.full_name, member.department, member.email].some(
      (field) => field.toLowerCase().includes(needle),
    ),
  );
}

export function buildStaffHref(search: string): string {
  const trimmed = search.trim();

  return trimmed === ""
    ? STAFF_ROUTE
    : `${STAFF_ROUTE}?q=${encodeURIComponent(trimmed)}`;
}
