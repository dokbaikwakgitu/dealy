-- Auto-generated ticket codes: MSG-xxx assigned on insert, TKT-xxxx added later.
--
-- Applied to the dealy project as migration 20270101024604_auto_generate_ticket_codes.
-- Also runnable by hand: Supabase Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement is idempotent.
--
-- Flow: the form omits msg_code / ticket_code -> createTicket() leaves both keys out of the
-- INSERT -> Postgres fills msg_code from the column DEFAULT via nextval() and keeps
-- ticket_code NULL until the ticket is resolved.

-- 1. Sequences that back the two codes.
create sequence if not exists public.tickets_msg_code_seq;
create sequence if not exists public.tickets_ticket_code_seq;

-- 2. Move each sequence past the highest code already in the table so new codes never collide
--    with seeded rows (MSG-404 -> next is MSG-405, TKT-1088 -> next is TKT-1089).
--    With is_called = false the very next nextval() returns the value set here.
select setval(
  'public.tickets_msg_code_seq',
  coalesce((select max(substring(msg_code from '^MSG-([0-9]+)$')::bigint) from public.tickets), 0) + 1,
  false
);

select setval(
  'public.tickets_ticket_code_seq',
  coalesce((select max(substring(ticket_code from '^TKT-([0-9]+)$')::bigint) from public.tickets), 0) + 1,
  false
);

-- 3. msg_code gets a sequence-backed DEFAULT so inserts that omit it never hit 23502.
--    lpad() keeps the padding for values below the width and leaves wider values untouched
--    (MSG-1000 stays MSG-1000).
--    ticket_code stays nullable with no default: it is written when the ticket is resolved,
--    using nextval('public.tickets_ticket_code_seq') or an app-side generator.
alter table public.tickets
  alter column msg_code set default ('MSG-' || lpad(nextval('public.tickets_msg_code_seq')::text, 3, '0')),
  alter column ticket_code drop not null,
  alter column ticket_code drop default;

-- 4. Defaults are evaluated with the privileges of the inserting role, so the Supabase API
--    roles need access to the sequences.
grant usage, select on sequence public.tickets_msg_code_seq to anon, authenticated, service_role;
grant usage, select on sequence public.tickets_ticket_code_seq to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Optional sanity check after running the script (rolls back, leaves no row):
--
-- begin;
--   insert into public.tickets (channel, subject, body, requester_id)
--   values ('Slack', 'Default test', 'Sequence default check',
--           (select id from public.staff limit 1))
--   returning msg_code, ticket_code, priority, status;
-- rollback;
-- ---------------------------------------------------------------------------