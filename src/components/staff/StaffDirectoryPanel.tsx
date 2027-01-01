import { StaffDirectoryTable } from "@/components/staff/StaffDirectoryTable";
import { getStaffDirectory } from "@/lib/data-service";
import {
  filterStaff,
  parseStaffQuery,
  type StaffSearchParams,
} from "@/lib/staff-params";

interface StaffDirectoryPanelProps {
  searchParams: Promise<StaffSearchParams>;
}

export async function StaffDirectoryPanel({
  searchParams,
}: StaffDirectoryPanelProps) {
  const query = parseStaffQuery(await searchParams);
  const staff = await getStaffDirectory();
  const visibleStaff = filterStaff(staff, query.search);

  return (
    <StaffDirectoryTable
      staff={visibleStaff}
      search={query.search}
      totalCount={staff.length}
    />
  );
}
