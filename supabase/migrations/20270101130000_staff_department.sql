-- Adds the department column the Staff Directory screen renders.
--
-- Applied to the dealy project as migration 20270101130000_staff_department.
-- Also runnable by hand: Supabase Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement is idempotent and never clobbers an edited value.
--
-- Flow: staff.department feeds the directory "Department" column and the search box ->
-- the backfill below only touches rows still sitting on the column default.

alter table public.staff
  add column if not exists department text not null default 'Unassigned';

comment on column public.staff.department is
  'Campus department the staff member belongs to; shown in the Staff Directory.';

update public.staff set department = 'Computer Science'
  where staff_id = 'NG-2084' and department = 'Unassigned';

update public.staff set department = 'Biology Lab Ops'
  where staff_id = 'NG-1193' and department = 'Unassigned';

update public.staff set department = 'Design & Media'
  where staff_id = 'NG-3041' and department = 'Unassigned';

update public.staff set department = 'Admissions'
  where staff_id = 'NG-1850' and department = 'Unassigned';

update public.staff set department = 'Facilities'
  where staff_id = 'NG-2410' and department = 'Unassigned';

update public.staff set department = 'Campus IT Ops'
  where role = 'IT Specialist' and department = 'Unassigned';
