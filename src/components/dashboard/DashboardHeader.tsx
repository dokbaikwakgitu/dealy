import { CreateTicketModal } from "@/components/CreateTicketModal";
import { getStaff } from "@/lib/staff-service";

export async function DashboardHeader() {
  const staff = await getStaff();

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex max-w-2xl flex-col gap-1">
        <h1 className="text-balance font-display text-2xl font-bold leading-8 tracking-tight text-on-surface">
          IT Helpdesk Dashboard
        </h1>
        <p className="text-pretty text-sm text-on-surface-variant">
          Monitor incoming tickets across Slack, Email, and walk-up channels,
          and keep campus IT operations moving.
        </p>
      </div>

      <CreateTicketModal staff={staff} />
    </header>
  );
}
