import { Icon } from "@/components/Icon";

export function DashboardHeader() {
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

      {/* Placeholder: the new-ticket form is wired up in a later step. */}
      <button
        type="button"
        disabled
        title="New ticket form coming soon"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-control bg-primary px-4 py-2 text-[13px] font-semibold text-on-primary transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Icon name="plus" className="h-4 w-4" />
        New Ticket
      </button>
    </header>
  );
}
