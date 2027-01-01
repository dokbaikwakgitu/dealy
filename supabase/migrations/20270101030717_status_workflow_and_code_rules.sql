-- Status workflow + strict code/status rules.
--
-- Applied to the dealy project as migration 20270101030717_status_workflow_and_code_rules.
-- Also runnable by hand: Supabase Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement is idempotent.
--
-- Rule set enforced below:
--   message  -> msg_code 'MSG-xxx' only, ticket_code stays NULL
--   ticketed -> msg_code 'MSG-xxx' + ticket_code 'TKT-xxxx'
--   resolved -> keeps the codes it already has
-- No client ever writes a code: the sequences/trigger below own both columns.

-- 1. Statuses: Queued/Ticketed/Resolved -> message/ticketed/resolved.
alter table public.tickets drop constraint if exists tickets_status_check;

update public.tickets
set status = case status
  when 'Queued' then 'message'
  when 'Ticketed' then 'ticketed'
  when 'Resolved' then 'resolved'
  else status
end
where status in ('Queued', 'Ticketed', 'Resolved');

alter table public.tickets alter column status set default 'message';

-- 2. Backfill rows that are already ticketed/resolved but never received a TKT code
--    (possible while ticket_code had no default and status was picked by hand).
update public.tickets
set ticket_code = 'TKT-' || lpad(nextval('public.tickets_ticket_code_seq')::text, 4, '0')
where status in ('ticketed', 'resolved') and ticket_code is null;

-- 3. Unconverted messages must not carry a ticket code.
update public.tickets
set ticket_code = null
where status = 'message' and ticket_code is not null;

-- 4. Every row needs a MSG code; msg_code stays NOT NULL, backed by its sequence default
--    (see migration 20270101024604_auto_generate_ticket_codes).
update public.tickets
set msg_code = 'MSG-' || lpad(nextval('public.tickets_msg_code_seq')::text, 3, '0')
where msg_code is null;

-- 5. Status + code format constraints.
alter table public.tickets
  add constraint tickets_status_check
  check (status in ('message', 'ticketed', 'resolved'));

alter table public.tickets drop constraint if exists tickets_msg_code_format;
alter table public.tickets
  add constraint tickets_msg_code_format check (msg_code ~ '^MSG-[0-9]+$');

alter table public.tickets drop constraint if exists tickets_ticket_code_format;
alter table public.tickets
  add constraint tickets_ticket_code_format
  check (ticket_code is null or ticket_code ~ '^TKT-[0-9]+$');

-- 6. Trigger that keeps both codes aligned with the status on every insert/update:
--    - msg_code is filled from its sequence whenever a caller sends nothing (or NULL),
--      so a 23502 on msg_code can no longer happen from any code path;
--    - message rows always have ticket_code NULL;
--    - ticketed/resolved rows get a TKT code the first time they need one, and keep it.
create or replace function public.tickets_sync_codes()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.msg_code is null then
    new.msg_code := 'MSG-' || lpad(nextval('public.tickets_msg_code_seq')::text, 3, '0');
  end if;

  if new.status = 'message' then
    new.ticket_code := null;
  elsif new.ticket_code is null then
    new.ticket_code := 'TKT-' || lpad(nextval('public.tickets_ticket_code_seq')::text, 4, '0');
  end if;

  return new;
end;
$$;

drop trigger if exists tickets_sync_codes on public.tickets;
create trigger tickets_sync_codes
  before insert or update of status, msg_code, ticket_code
  on public.tickets
  for each row
  execute function public.tickets_sync_codes();
