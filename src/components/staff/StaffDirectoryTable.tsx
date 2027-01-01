import { StaffSearchInput } from "@/components/staff/StaffSearchInput";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { StaffDirectoryEntry } from "@/types";

const HEAD_CLASS =
  "h-auto px-4 py-3 text-xs font-semibold uppercase tracking-wide text-on-surface-variant";

const CELL_CLASS = "px-4 py-3 align-top";

interface StaffDirectoryTableProps {
  staff: StaffDirectoryEntry[];
  search: string;
  totalCount: number;
}

export function StaffDirectoryTable({
  staff,
  search,
  totalCount,
}: StaffDirectoryTableProps) {
  return (
    <section
      aria-label="Staff directory"
      className="flex flex-col gap-4 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card"
    >
      <StaffSearchInput search={search} />

      <div className="rounded-card border border-outline-variant">
        <Table>
          <TableHeader className="border-b border-outline-variant bg-surface-low">
            <TableRow className="border-0 hover:bg-transparent">
              <TableHead scope="col" className={HEAD_CLASS}>
                ID Number
              </TableHead>
              <TableHead scope="col" className={HEAD_CLASS}>
                Name
              </TableHead>
              <TableHead scope="col" className={HEAD_CLASS}>
                Department
              </TableHead>
              <TableHead scope="col" className={HEAD_CLASS}>
                Company Email
              </TableHead>
              <TableHead scope="col" className={HEAD_CLASS}>
                Assigned Assets
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-outline-variant">
            {staff.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={5}
                  className="px-4 py-10 text-center text-sm text-on-surface-variant"
                >
                  {totalCount === 0
                    ? "No staff records yet."
                    : `No staff match "${search}". Try an NG-ID, name, department, or email.`}
                </TableCell>
              </TableRow>
            ) : (
              staff.map((member) => (
                <TableRow key={member.id} className="hover:bg-surface-low">
                  <TableCell
                    className={cn(
                      CELL_CLASS,
                      "font-mono text-[13px] tabular-nums text-primary",
                    )}
                  >
                    {member.staff_id}
                  </TableCell>
                  <TableCell
                    className={cn(
                      CELL_CLASS,
                      "text-[15px] font-semibold text-on-surface",
                    )}
                  >
                    {member.full_name}
                  </TableCell>
                  <TableCell
                    className={cn(
                      CELL_CLASS,
                      "text-sm text-on-surface-variant",
                    )}
                  >
                    {member.department}
                  </TableCell>
                  <TableCell
                    className={cn(
                      CELL_CLASS,
                      "font-mono text-xs text-on-surface-variant",
                    )}
                  >
                    {member.email}
                  </TableCell>
                  <TableCell
                    className={cn(
                      CELL_CLASS,
                      "font-mono text-xs tabular-nums text-on-surface",
                    )}
                  >
                    {member.assigned_assets.length > 0
                      ? member.assigned_assets.join(", ")
                      : "None"}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
