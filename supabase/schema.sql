-- Household chores — piggyback on the existing School Compass Supabase
-- project (same project as Comparison-tool / schoolcompass.uk).
-- Do NOT run this on the home_learning project.
--
-- One-time setup (or re-run after pulls):
--   1. Open the School Compass project in Supabase
--   2. SQL → New query → paste this file → Run
--   3. Storage → create public bucket `chore-photos` if the insert below
--      did not (Dashboard may require manual create on some plans)
--
-- Safe to re-run. Keeps legacy `public.chores` and adds people / templates /
-- instances / completion_events for the richer chore model.
-- This slice also adds: template recurrence + points; completion assessment;
-- task_instances.complete_by (assignee hold until that time, then release);
-- weekly points reset: household_meta.last_points_reset_at + points_history.
--
-- Scoreboard model (additive, preferred):
--   current points = sum(approved points_awarded) where award time >= last_points_reset_at
--                  + sum(points_adjustments.points) where created_at >= last_points_reset_at
--   Manual corrections use signed points_adjustments (positive add / negative remove).
--   On Sunday night (Monday 00:00 household TZ), Pages snapshots current totals into
--   points_history then advances last_points_reset_at. Completions are never deleted.
--   Pocket money: when a child’s closed-week points >= people.points_target (>0),
--   Pages adds people.pocket_money_amount to people.pocket_money_owed (idempotent via
--   pocket_money_last_credited_week). Manage “Pocket Money Paid” zeros owed.
-- Optional server cron (not required for v1 — client idempotent reset on load):
--   -- select cron.schedule('chores-weekly-points-reset', '5 0 * * 1', $$ … $$);
--   -- Prefer Europe/London Monday 00:05; client still reconciles if cron is absent.

-- ---------------------------------------------------------------------------
-- Legacy flat board (Pages fallback + older clients)
-- ---------------------------------------------------------------------------

create table if not exists public.chores (
  id text primary key,
  title text not null,
  description text,
  assignee text,
  status text not null default 'open'
    check (status in ('open', 'done')),
  due_date date,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists chores_status_idx on public.chores (status);
create index if not exists chores_created_at_idx on public.chores (created_at desc);

alter table public.chores enable row level security;

revoke all on table public.chores from anon, authenticated;
grant select, insert, update, delete on table public.chores to anon;
grant select, insert, update, delete on table public.chores to service_role;

drop policy if exists chores_anon_select on public.chores;
drop policy if exists chores_anon_insert on public.chores;
drop policy if exists chores_anon_update on public.chores;
drop policy if exists chores_anon_delete on public.chores;
drop policy if exists "chores_anon_select" on public.chores;
drop policy if exists "chores_anon_insert" on public.chores;
drop policy if exists "chores_anon_update" on public.chores;
drop policy if exists "chores_anon_delete" on public.chores;

create policy chores_anon_select
  on public.chores for select to anon
  using (true);

create policy chores_anon_insert
  on public.chores for insert to anon
  with check (
    status in ('open', 'done')
    and char_length(title) between 1 and 200
  );

create policy chores_anon_update
  on public.chores for update to anon
  using (true)
  with check (status in ('open', 'done'));

create policy chores_anon_delete
  on public.chores for delete to anon
  using (true);

-- ---------------------------------------------------------------------------
-- People
-- ---------------------------------------------------------------------------

create table if not exists public.people (
  id text primary key,
  display_name text not null,
  role text not null default 'child'
    check (role in ('parent', 'child', 'other')),
  active boolean not null default true,
  -- Hex #RRGGBB; page background tint when this person is selected in “I am”.
  color text not null default '#3d8b6e',
  -- Weekly points target (children). Null/0 = no target / no auto pocket-money credit.
  points_target integer,
  -- £ amount credited to pocket_money_owed when weekly points meet the target.
  pocket_money_amount numeric(10, 2) not null default 0,
  -- Running pocket-money tally owed to this child (Paid resets to 0).
  pocket_money_owed numeric(10, 2) not null default 0,
  -- week_ending (Mon 00:00 household TZ) last credited — makes weekly credit idempotent.
  pocket_money_last_credited_week timestamptz,
  created_at timestamptz not null default now()
);

alter table public.people add column if not exists color text;

update public.people as p
set color = d.color
from (
  select
    id,
    (array[
      '#3d8b6e',
      '#c46b3a',
      '#3a7ca5',
      '#b85c7a',
      '#8a7a3d',
      '#2e8b8b',
      '#c49a3a',
      '#6d7f9c'
    ])[
      ((row_number() over (order by created_at nulls last, id) - 1) % 8) + 1
    ] as color
  from public.people
) as d
where p.id = d.id
  and (
    p.color is null
    or btrim(p.color) = ''
    or p.color !~ '^#[0-9A-Fa-f]{6}$'
  );

alter table public.people
  alter column color set default '#3d8b6e';

update public.people set color = '#3d8b6e' where color is null;

alter table public.people
  alter column color set not null;

alter table public.people add column if not exists points_target integer;
alter table public.people add column if not exists pocket_money_amount numeric(10, 2);
alter table public.people add column if not exists pocket_money_owed numeric(10, 2);
alter table public.people add column if not exists pocket_money_last_credited_week timestamptz;

update public.people set pocket_money_amount = 0 where pocket_money_amount is null;
update public.people set pocket_money_owed = 0 where pocket_money_owed is null;

alter table public.people alter column pocket_money_amount set default 0;
alter table public.people alter column pocket_money_owed set default 0;
alter table public.people alter column pocket_money_amount set not null;
alter table public.people alter column pocket_money_owed set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_color_hex_check'
  ) then
    alter table public.people
      add constraint people_color_hex_check
      check (color ~ '^#[0-9A-Fa-f]{6}$');
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_points_target_check'
  ) then
    alter table public.people
      add constraint people_points_target_check
      check (points_target is null or points_target >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_pocket_money_amount_check'
  ) then
    alter table public.people
      add constraint people_pocket_money_amount_check
      check (pocket_money_amount >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_pocket_money_owed_check'
  ) then
    alter table public.people
      add constraint people_pocket_money_owed_check
      check (pocket_money_owed >= 0);
  end if;
end $$;

create unique index if not exists people_display_name_ci_idx
  on public.people (lower(display_name));

alter table public.people enable row level security;

revoke all on table public.people from anon, authenticated;
grant select, insert, update, delete on table public.people to anon;
grant select, insert, update, delete on table public.people to service_role;

drop policy if exists people_anon_select on public.people;
drop policy if exists people_anon_insert on public.people;
drop policy if exists people_anon_update on public.people;
drop policy if exists people_anon_delete on public.people;

create policy people_anon_select
  on public.people for select to anon using (true);

create policy people_anon_insert
  on public.people for insert to anon
  with check (char_length(display_name) between 1 and 80);

create policy people_anon_update
  on public.people for update to anon using (true) with check (true);

create policy people_anon_delete
  on public.people for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Task templates (recurring kinds + steps + reference photo)
-- ---------------------------------------------------------------------------

create table if not exists public.task_templates (
  id text primary key,
  title text not null,
  description text,
  parent_template_id text references public.task_templates (id) on delete set null,
  kind text not null default 'once'
    check (kind in ('daily', 'periodic', 'once')),
  -- Legacy day-based cooldown (kept for nudges / older clients).
  -- Prefer recurrence_interval + recurrence_unit; sync cooldown_days on write.
  cooldown_days integer,
  -- Periodic default product rule: every 4 weeks (custom N day|week allowed).
  recurrence_interval integer,
  recurrence_unit text
    check (recurrence_unit is null or recurrence_unit in ('day', 'week')),
  -- Reward points (admin/parent sets); awarded on assessment approve.
  points integer not null default 1
    check (points >= 0),
  estimated_minutes integer,
  effort_weight numeric not null default 1,
  steps jsonb not null default '[]'::jsonb,
  reference_photo_path text,
  default_assignee_person_id text references public.people (id) on delete set null,
  created_from text not null default 'manual'
    check (created_from in ('notice', 'manual', 'import', 'split')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Additive columns when the table already existed without them (single-line for paste safety).
alter table public.task_templates add column if not exists recurrence_interval integer;
alter table public.task_templates add column if not exists recurrence_unit text;
alter table public.task_templates add column if not exists points integer not null default 1;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'task_templates_recurrence_unit_check'
  ) then
    alter table public.task_templates
      add constraint task_templates_recurrence_unit_check
      check (recurrence_unit is null or recurrence_unit in ('day', 'week'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'task_templates_points_check'
  ) then
    alter table public.task_templates
      add constraint task_templates_points_check
      check (points >= 0);
  end if;
end $$;

create index if not exists task_templates_parent_idx
  on public.task_templates (parent_template_id);
create index if not exists task_templates_active_idx
  on public.task_templates (active);

alter table public.task_templates enable row level security;

revoke all on table public.task_templates from anon, authenticated;
grant select, insert, update, delete on table public.task_templates to anon;
grant select, insert, update, delete on table public.task_templates to service_role;

drop policy if exists task_templates_anon_select on public.task_templates;
drop policy if exists task_templates_anon_insert on public.task_templates;
drop policy if exists task_templates_anon_update on public.task_templates;
drop policy if exists task_templates_anon_delete on public.task_templates;

create policy task_templates_anon_select
  on public.task_templates for select to anon using (true);

create policy task_templates_anon_insert
  on public.task_templates for insert to anon
  with check (char_length(title) between 1 and 200);

create policy task_templates_anon_update
  on public.task_templates for update to anon using (true) with check (true);

create policy task_templates_anon_delete
  on public.task_templates for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Task instances (actionable work)
-- ---------------------------------------------------------------------------

create table if not exists public.task_instances (
  id text primary key,
  template_id text references public.task_templates (id) on delete set null,
  parent_instance_id text references public.task_instances (id) on delete set null,
  title text not null,
  description text,
  estimated_minutes integer,
  status text not null default 'open'
    check (status in ('noticed', 'open', 'assigned', 'done', 'waiting', 'retired')),
  assignee_person_id text references public.people (id) on delete set null,
  -- Denormalized display name for list UIs / legacy parity
  assignee text,
  noticed_at timestamptz,
  opened_at timestamptz,
  assigned_at timestamptz,
  completed_at timestamptz,
  due_at timestamptz,
  due_date date,
  -- Assignee holds the task only until this instant. After complete_by, the
  -- Pages client clears the assignee and returns status to open (anyone may
  -- mark it done). Null means no timed hold.
  complete_by timestamptz,
  source text not null default 'manual'
    check (source in ('notice', 'schedule', 'manual', 'split')),
  created_at timestamptz not null default now()
);

create index if not exists task_instances_status_idx
  on public.task_instances (status);
create index if not exists task_instances_created_at_idx
  on public.task_instances (created_at desc);
create index if not exists task_instances_assignee_person_idx
  on public.task_instances (assignee_person_id);
create index if not exists task_instances_template_idx
  on public.task_instances (template_id);

-- Additive when task_instances already existed without the hold column.
-- REQUIRED if Add task fails with PGRST204 ("Could not find the 'complete_by'
-- column"). Older School Compass deploys created task_instances before this
-- column landed; Pages clients that sent complete_by (even null) were rejected
-- and the new open task never appeared. Safe to re-run.
alter table public.task_instances add column if not exists complete_by timestamptz;

create index if not exists task_instances_complete_by_idx
  on public.task_instances (complete_by)
  where complete_by is not null and status = 'assigned';

alter table public.task_instances enable row level security;

revoke all on table public.task_instances from anon, authenticated;
grant select, insert, update, delete on table public.task_instances to anon;
grant select, insert, update, delete on table public.task_instances to service_role;

drop policy if exists task_instances_anon_select on public.task_instances;
drop policy if exists task_instances_anon_insert on public.task_instances;
drop policy if exists task_instances_anon_update on public.task_instances;
drop policy if exists task_instances_anon_delete on public.task_instances;

create policy task_instances_anon_select
  on public.task_instances for select to anon using (true);

create policy task_instances_anon_insert
  on public.task_instances for insert to anon
  with check (char_length(title) between 1 and 200);

create policy task_instances_anon_update
  on public.task_instances for update to anon using (true) with check (true);

create policy task_instances_anon_delete
  on public.task_instances for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Completion events (effort signal + temporary proof photo)
-- Proof TTL (product default): 7 days from completed_at, or until the next
-- completion for the same template — whichever first. App sets proof_expires_at.
-- ---------------------------------------------------------------------------

create table if not exists public.completion_events (
  id text primary key,
  instance_id text not null references public.task_instances (id) on delete cascade,
  template_id text references public.task_templates (id) on delete set null,
  person_id text references public.people (id) on delete set null,
  completed_at timestamptz not null default now(),
  actual_minutes integer,
  felt_difficulty text check (
    felt_difficulty is null
    or felt_difficulty in ('easy', 'ok', 'hard')
  ),
  estimated_minutes_at_start integer,
  proof_photo_path text,
  proof_expires_at timestamptz,
  -- Points land on the scoreboard only after parent/admin assessment.
  assessment_status text not null default 'pending'
    check (assessment_status in ('pending', 'approved', 'rejected')),
  points_awarded integer,
  assessed_by_person_id text references public.people (id) on delete set null,
  assessed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.completion_events add column if not exists assessment_status text not null default 'pending';
alter table public.completion_events add column if not exists points_awarded integer;
alter table public.completion_events add column if not exists assessed_by_person_id text references public.people (id) on delete set null;
alter table public.completion_events add column if not exists assessed_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'completion_events_assessment_status_check'
  ) then
    alter table public.completion_events
      add constraint completion_events_assessment_status_check
      check (assessment_status in ('pending', 'approved', 'rejected'));
  end if;
end $$;

create index if not exists completion_events_instance_idx
  on public.completion_events (instance_id);
create index if not exists completion_events_template_idx
  on public.completion_events (template_id);
create index if not exists completion_events_proof_expires_idx
  on public.completion_events (proof_expires_at)
  where proof_photo_path is not null;
create index if not exists completion_events_assessment_idx
  on public.completion_events (assessment_status);
create index if not exists completion_events_person_awarded_idx
  on public.completion_events (person_id)
  where assessment_status = 'approved';

alter table public.completion_events enable row level security;

revoke all on table public.completion_events from anon, authenticated;
grant select, insert, update, delete on public.completion_events to anon;
grant select, insert, update, delete on public.completion_events to service_role;

drop policy if exists completion_events_anon_select on public.completion_events;
drop policy if exists completion_events_anon_insert on public.completion_events;
drop policy if exists completion_events_anon_update on public.completion_events;
drop policy if exists completion_events_anon_delete on public.completion_events;

create policy completion_events_anon_select
  on public.completion_events for select to anon using (true);

create policy completion_events_anon_insert
  on public.completion_events for insert to anon with check (true);

create policy completion_events_anon_update
  on public.completion_events for update to anon using (true) with check (true);

create policy completion_events_anon_delete
  on public.completion_events for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Household meta (timezone + last weekly points reset)
-- Singleton row id = 'default'. Pages seeds / advances last_points_reset_at.
-- ---------------------------------------------------------------------------

create table if not exists public.household_meta (
  id text primary key default 'default',
  timezone text not null default 'Europe/London',
  last_points_reset_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.household_meta add column if not exists timezone text not null default 'Europe/London';
alter table public.household_meta add column if not exists last_points_reset_at timestamptz;
alter table public.household_meta add column if not exists updated_at timestamptz not null default now();

insert into public.household_meta (id, timezone)
values ('default', 'Europe/London')
on conflict (id) do nothing;

alter table public.household_meta enable row level security;

revoke all on table public.household_meta from anon, authenticated;
grant select, insert, update, delete on table public.household_meta to anon;
grant select, insert, update, delete on table public.household_meta to service_role;

drop policy if exists household_meta_anon_select on public.household_meta;
drop policy if exists household_meta_anon_insert on public.household_meta;
drop policy if exists household_meta_anon_update on public.household_meta;
drop policy if exists household_meta_anon_delete on public.household_meta;

create policy household_meta_anon_select
  on public.household_meta for select to anon using (true);

create policy household_meta_anon_insert
  on public.household_meta for insert to anon with check (true);

create policy household_meta_anon_update
  on public.household_meta for update to anon using (true) with check (true);

create policy household_meta_anon_delete
  on public.household_meta for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Points history (one row per person per closed week)
-- week_ending = Monday 00:00 household TZ that closed the prior Sunday night.
-- Unique (week_ending, person_id) makes client reset idempotent across devices.
-- ---------------------------------------------------------------------------

create table if not exists public.points_history (
  id text primary key,
  week_ending timestamptz not null,
  period_label text,
  person_id text not null references public.people (id) on delete cascade,
  display_name text not null,
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);

alter table public.points_history add column if not exists week_ending timestamptz;
alter table public.points_history add column if not exists period_label text;
alter table public.points_history add column if not exists person_id text;
alter table public.points_history add column if not exists display_name text;
alter table public.points_history add column if not exists points integer not null default 0;
alter table public.points_history add column if not exists created_at timestamptz not null default now();

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'points_history_week_person_uidx'
  ) then
    alter table public.points_history
      add constraint points_history_week_person_uidx
      unique (week_ending, person_id);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'points_history_points_check'
  ) then
    alter table public.points_history
      add constraint points_history_points_check
      check (points >= 0);
  end if;
end $$;

create index if not exists points_history_week_ending_idx
  on public.points_history (week_ending desc);
create index if not exists points_history_person_idx
  on public.points_history (person_id);

alter table public.points_history enable row level security;

revoke all on table public.points_history from anon, authenticated;
grant select, insert, update, delete on table public.points_history to anon;
grant select, insert, update, delete on table public.points_history to service_role;

drop policy if exists points_history_anon_select on public.points_history;
drop policy if exists points_history_anon_insert on public.points_history;
drop policy if exists points_history_anon_update on public.points_history;
drop policy if exists points_history_anon_delete on public.points_history;

create policy points_history_anon_select
  on public.points_history for select to anon using (true);

create policy points_history_anon_insert
  on public.points_history for insert to anon with check (true);

create policy points_history_anon_update
  on public.points_history for update to anon using (true) with check (true);

create policy points_history_anon_delete
  on public.points_history for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Points adjustments (admin corrections: signed points per person)
-- Live scoreboard adds these for created_at >= last_points_reset_at.
-- ---------------------------------------------------------------------------

create table if not exists public.points_adjustments (
  id text primary key,
  person_id text not null references public.people (id) on delete cascade,
  points integer not null,
  reason text,
  created_at timestamptz not null default now(),
  created_by_person_id text references public.people (id) on delete set null
);

alter table public.points_adjustments add column if not exists person_id text;
alter table public.points_adjustments add column if not exists points integer;
alter table public.points_adjustments add column if not exists reason text;
alter table public.points_adjustments add column if not exists created_at timestamptz not null default now();
alter table public.points_adjustments add column if not exists created_by_person_id text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'points_adjustments_points_nonzero_check'
  ) then
    alter table public.points_adjustments
      add constraint points_adjustments_points_nonzero_check
      check (points <> 0);
  end if;
end $$;

create index if not exists points_adjustments_person_idx
  on public.points_adjustments (person_id);
create index if not exists points_adjustments_created_at_idx
  on public.points_adjustments (created_at desc);
create index if not exists points_adjustments_person_created_idx
  on public.points_adjustments (person_id, created_at desc);

alter table public.points_adjustments enable row level security;

revoke all on table public.points_adjustments from anon, authenticated;
grant select, insert, update, delete on table public.points_adjustments to anon;
grant select, insert, update, delete on table public.points_adjustments to service_role;

drop policy if exists points_adjustments_anon_select on public.points_adjustments;
drop policy if exists points_adjustments_anon_insert on public.points_adjustments;
drop policy if exists points_adjustments_anon_update on public.points_adjustments;
drop policy if exists points_adjustments_anon_delete on public.points_adjustments;

create policy points_adjustments_anon_select
  on public.points_adjustments for select to anon using (true);

create policy points_adjustments_anon_insert
  on public.points_adjustments for insert to anon
  with check (points <> 0);

create policy points_adjustments_anon_update
  on public.points_adjustments for update to anon using (true) with check (points <> 0);

create policy points_adjustments_anon_delete
  on public.points_adjustments for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- Storage: chore-photos (reference = durable; proof = temporary)
-- Manual fallback: Dashboard → Storage → New bucket → id `chore-photos`, public.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chore-photos',
  'chore-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists chore_photos_anon_select on storage.objects;
drop policy if exists chore_photos_anon_insert on storage.objects;
drop policy if exists chore_photos_anon_update on storage.objects;
drop policy if exists chore_photos_anon_delete on storage.objects;

create policy chore_photos_anon_select
  on storage.objects for select to anon
  using (bucket_id = 'chore-photos');

create policy chore_photos_anon_insert
  on storage.objects for insert to anon
  with check (bucket_id = 'chore-photos');

create policy chore_photos_anon_update
  on storage.objects for update to anon
  using (bucket_id = 'chore-photos')
  with check (bucket_id = 'chore-photos');

create policy chore_photos_anon_delete
  on storage.objects for delete to anon
  using (bucket_id = 'chore-photos');

-- ---------------------------------------------------------------------------
-- Shared chore splits (Agree / Disagree). Paste-only slice: share-split.sql
-- ---------------------------------------------------------------------------

-- Paste into School Compass Supabase → SQL → New query → Run.
-- Shared chore point splits with Agree / Disagree consensus.
-- Safe to re-run. Also mirrored in repo supabase/schema.sql.
--
-- Flow (Pages client):
--   1. Mark done with Share → create completion (pending) + share_negotiations
--      + share_allocations (percents sum to 100).
--   2. Non-proposers Agree or Disagree. Proposer is auto-agreed.
--   3. All non-proposers Agree → award integer shares (largest remainder) via
--      primary completion + sibling completion_events (share_of_completion_id).
--   4. Disagree increments disagree_count (cumulative across rounds). If
--      disagree_count > participant_count → void (0 pts everyone). Else a new
--      split can be proposed (round++).
--   5. Scoreboard still = sum(approved points_awarded) since last_points_reset_at.

-- ---------------------------------------------------------------------------
-- completion_events.share_of_completion_id
-- Sibling award rows point at the primary Mark-done completion. List/meta UIs
-- ignore siblings (only rows where this is null).
-- ---------------------------------------------------------------------------

alter table public.completion_events
  add column if not exists share_of_completion_id text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'completion_events_share_of_completion_id_fkey'
  ) then
    alter table public.completion_events
      add constraint completion_events_share_of_completion_id_fkey
      foreign key (share_of_completion_id)
      references public.completion_events (id)
      on delete cascade;
  end if;
end $$;

create index if not exists completion_events_share_of_idx
  on public.completion_events (share_of_completion_id)
  where share_of_completion_id is not null;

-- ---------------------------------------------------------------------------
-- share_negotiations — one negotiation per shared completion
-- ---------------------------------------------------------------------------

create table if not exists public.share_negotiations (
  id text primary key,
  instance_id text not null references public.task_instances (id) on delete cascade,
  completion_id text not null references public.completion_events (id) on delete cascade,
  proposer_person_id text not null references public.people (id) on delete restrict,
  status text not null default 'pending_agreement'
    check (status in ('pending_agreement', 'agreed', 'voided')),
  total_points integer not null check (total_points >= 0),
  participant_count integer not null check (participant_count >= 2),
  -- Cumulative Disagree clicks across all rounds for this negotiation.
  -- Void when disagree_count > participant_count (strictly more).
  disagree_count integer not null default 0 check (disagree_count >= 0),
  round integer not null default 1 check (round >= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.share_negotiations add column if not exists instance_id text;
alter table public.share_negotiations add column if not exists completion_id text;
alter table public.share_negotiations add column if not exists proposer_person_id text;
alter table public.share_negotiations add column if not exists status text;
alter table public.share_negotiations add column if not exists total_points integer;
alter table public.share_negotiations add column if not exists participant_count integer;
alter table public.share_negotiations add column if not exists disagree_count integer;
alter table public.share_negotiations add column if not exists round integer;
alter table public.share_negotiations add column if not exists created_at timestamptz;
alter table public.share_negotiations add column if not exists updated_at timestamptz;

update public.share_negotiations set status = 'pending_agreement' where status is null;
update public.share_negotiations set disagree_count = 0 where disagree_count is null;
update public.share_negotiations set round = 1 where round is null;
update public.share_negotiations set created_at = now() where created_at is null;
update public.share_negotiations set updated_at = now() where updated_at is null;

alter table public.share_negotiations alter column status set default 'pending_agreement';
alter table public.share_negotiations alter column disagree_count set default 0;
alter table public.share_negotiations alter column round set default 1;
alter table public.share_negotiations alter column created_at set default now();
alter table public.share_negotiations alter column updated_at set default now();

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_negotiations_status_check'
  ) then
    alter table public.share_negotiations
      add constraint share_negotiations_status_check
      check (status in ('pending_agreement', 'agreed', 'voided'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_negotiations_total_points_check'
  ) then
    alter table public.share_negotiations
      add constraint share_negotiations_total_points_check
      check (total_points >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_negotiations_participant_count_check'
  ) then
    alter table public.share_negotiations
      add constraint share_negotiations_participant_count_check
      check (participant_count >= 2);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_negotiations_disagree_count_check'
  ) then
    alter table public.share_negotiations
      add constraint share_negotiations_disagree_count_check
      check (disagree_count >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_negotiations_round_check'
  ) then
    alter table public.share_negotiations
      add constraint share_negotiations_round_check
      check (round >= 1);
  end if;
end $$;

create unique index if not exists share_negotiations_completion_uidx
  on public.share_negotiations (completion_id);

create index if not exists share_negotiations_instance_idx
  on public.share_negotiations (instance_id);

create index if not exists share_negotiations_status_idx
  on public.share_negotiations (status);

alter table public.share_negotiations enable row level security;

revoke all on table public.share_negotiations from anon, authenticated;
grant select, insert, update, delete on table public.share_negotiations to anon;
grant select, insert, update, delete on table public.share_negotiations to service_role;

drop policy if exists share_negotiations_anon_select on public.share_negotiations;
drop policy if exists share_negotiations_anon_insert on public.share_negotiations;
drop policy if exists share_negotiations_anon_update on public.share_negotiations;
drop policy if exists share_negotiations_anon_delete on public.share_negotiations;

create policy share_negotiations_anon_select
  on public.share_negotiations for select to anon using (true);

create policy share_negotiations_anon_insert
  on public.share_negotiations for insert to anon with check (true);

create policy share_negotiations_anon_update
  on public.share_negotiations for update to anon using (true) with check (true);

create policy share_negotiations_anon_delete
  on public.share_negotiations for delete to anon using (true);

-- ---------------------------------------------------------------------------
-- share_allocations — one row per participant per negotiation
-- ---------------------------------------------------------------------------

create table if not exists public.share_allocations (
  id text primary key,
  negotiation_id text not null references public.share_negotiations (id) on delete cascade,
  person_id text not null references public.people (id) on delete cascade,
  -- Percent of total_points (must sum to 100 across the negotiation).
  share_percent numeric(6, 2) not null
    check (share_percent > 0 and share_percent <= 100),
  -- Filled when status becomes agreed (integer share via largest remainder).
  points integer,
  -- null until this person responds this round. Proposer starts as 'agree'.
  response text
    check (response is null or response in ('agree', 'disagree')),
  responded_at timestamptz,
  -- Sibling completion_events.id that carries this person's approved points
  -- (null for proposer — they keep the primary completion_id).
  award_completion_id text references public.completion_events (id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.share_allocations add column if not exists negotiation_id text;
alter table public.share_allocations add column if not exists person_id text;
alter table public.share_allocations add column if not exists share_percent numeric(6, 2);
alter table public.share_allocations add column if not exists points integer;
alter table public.share_allocations add column if not exists response text;
alter table public.share_allocations add column if not exists responded_at timestamptz;
alter table public.share_allocations add column if not exists award_completion_id text;
alter table public.share_allocations add column if not exists created_at timestamptz;

update public.share_allocations set created_at = now() where created_at is null;
alter table public.share_allocations alter column created_at set default now();

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_allocations_share_percent_check'
  ) then
    alter table public.share_allocations
      add constraint share_allocations_share_percent_check
      check (share_percent > 0 and share_percent <= 100);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_allocations_response_check'
  ) then
    alter table public.share_allocations
      add constraint share_allocations_response_check
      check (response is null or response in ('agree', 'disagree'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'share_allocations_negotiation_person_uidx'
  ) then
    alter table public.share_allocations
      add constraint share_allocations_negotiation_person_uidx
      unique (negotiation_id, person_id);
  end if;
end $$;

create index if not exists share_allocations_negotiation_idx
  on public.share_allocations (negotiation_id);

create index if not exists share_allocations_person_idx
  on public.share_allocations (person_id);

alter table public.share_allocations enable row level security;

revoke all on table public.share_allocations from anon, authenticated;
grant select, insert, update, delete on table public.share_allocations to anon;
grant select, insert, update, delete on table public.share_allocations to service_role;

drop policy if exists share_allocations_anon_select on public.share_allocations;
drop policy if exists share_allocations_anon_insert on public.share_allocations;
drop policy if exists share_allocations_anon_update on public.share_allocations;
drop policy if exists share_allocations_anon_delete on public.share_allocations;

create policy share_allocations_anon_select
  on public.share_allocations for select to anon using (true);

create policy share_allocations_anon_insert
  on public.share_allocations for insert to anon with check (true);

create policy share_allocations_anon_update
  on public.share_allocations for update to anon using (true) with check (true);

create policy share_allocations_anon_delete
  on public.share_allocations for delete to anon using (true);


-- ---------------------------------------------------------------------------
-- Password accounts + session-scoped RLS. Paste-only slice: accounts.sql
-- Runs last so it replaces the open *_anon_* policies created above.
-- ---------------------------------------------------------------------------

-- Household chores — password accounts + session-scoped access.
-- Paste into School Compass Supabase → SQL → New query → Run.
-- Safe to re-run (idempotent). Also inlined at the end of supabase/schema.sql.
--
-- What this does
--   * public.chores_accounts: one bcrypt-hashed password per person (pgcrypto).
--     Every existing person (and anyone added later) starts with password 1234
--     and must_change_password = true. Re-running never resets a changed password.
--   * public.chores_sessions: device sessions. Only a SHA-256 of the token is
--     stored; the Pages app keeps the raw token in localStorage and sends it as
--     the `x-chores-session` request header on every PostgREST call.
--   * RPCs (security definer): chores_login_people, chores_login, chores_session,
--     chores_logout, chores_change_password, chores_reset_password,
--     chores_account_status.
--   * RLS on every chores table: reads need a signed-in session; writes need a
--     parent session, except the Mark-done path for child/other sessions, which
--     triggers validate column by column (complete as yourself, template points
--     only, release expired holds, promote due resting tasks, schedule the next
--     cycle, retire true duplicates).
--
-- Roles come from public.people.role:  parent = admin, child / other = Mark done only.
--   Check:   select display_name, role from public.people order by role, display_name;
--   Change:  update public.people set role = 'parent' where display_name = 'Sian';
-- Emergency password reset (SQL editor only, not callable from the app):
--   select public.chores_admin_reset_password('Jamie');          -- back to 1234
--   select public.chores_admin_reset_password('Jamie', 'newpw');

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Roles on people (column already exists on School Compass; kept for fresh DBs)
-- ---------------------------------------------------------------------------

alter table public.people add column if not exists role text not null default 'child';
alter table public.people alter column role set default 'child';
update public.people set role = 'child' where role is null or role not in ('parent', 'child', 'other');

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'people_role_check'
  ) then
    alter table public.people
      add constraint people_role_check check (role in ('parent', 'child', 'other'));
  end if;
  if not exists (
    select 1 from public.people where role = 'parent' and coalesce(active, true)
  ) then
    raise notice 'No active parent in public.people — set one with: update public.people set role = ''parent'' where display_name = ''…'';';
  end if;
end $$;

-- Counts done → not-done transitions so a reopened task can be completed again
-- without letting child sessions stack duplicate completions on one instance.
alter table public.task_instances add column if not exists reopen_count integer not null default 0;

-- ---------------------------------------------------------------------------
-- Accounts + sessions (no anon/authenticated access at all)
-- ---------------------------------------------------------------------------

create table if not exists public.chores_accounts (
  person_id text primary key references public.people (id) on delete cascade,
  password_hash text not null,
  must_change_password boolean not null default true,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  last_login_at timestamptz,
  password_changed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chores_sessions (
  token_hash text primary key,
  person_id text not null references public.people (id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  user_agent text
);

create index if not exists chores_sessions_person_idx on public.chores_sessions (person_id);

alter table public.chores_accounts enable row level security;
alter table public.chores_sessions enable row level security;
revoke all on table public.chores_accounts from public, anon, authenticated;
revoke all on table public.chores_sessions from public, anon, authenticated;
grant all on table public.chores_accounts to service_role;
grant all on table public.chores_sessions to service_role;

-- ---------------------------------------------------------------------------
-- Internal helpers
-- ---------------------------------------------------------------------------

create or replace function public.chores_hash_password(p_password text)
returns text
language sql
volatile
set search_path = public, extensions, pg_temp
as $$
  select crypt(p_password, gen_salt('bf', 10));
$$;

create or replace function public.chores_token_hash(p_token text)
returns text
language sql
immutable
set search_path = public, extensions, pg_temp
as $$
  select encode(digest(coalesce(p_token, ''), 'sha256'), 'hex');
$$;

create or replace function public.chores_password_problem(p_password text)
returns text
language sql
immutable
as $$
  select case
    when p_password is null or char_length(p_password) < 4 then 'Use at least 4 characters.'
    when octet_length(p_password) > 72 then 'Use at most 72 characters.'
    else null
  end;
$$;

create or replace function public.chores_person_json(p_person_id text)
returns jsonb
language sql
stable
security definer
set search_path = public, extensions, pg_temp
as $$
  select jsonb_build_object(
    'id', p.id,
    'display_name', p.display_name,
    'role', p.role,
    'color', to_jsonb(p) ->> 'color'
  )
  from public.people p
  where p.id = p_person_id;
$$;

-- Earliest due_at a child session may give the next cycle of a recurring
-- template (mirrors nextDueAt in web/public/app.js, minus an hour of slack).
create or replace function public.chores_min_next_due(p_kind text, p_interval integer, p_unit text)
returns timestamptz
language sql
stable
as $$
  select case
    when p_kind = 'daily' then
      ((date_trunc('day', now() at time zone 'UTC') + interval '1 day') at time zone 'UTC')
        - interval '1 hour'
    else
      now()
        + make_interval(days =>
            coalesce(
              nullif(p_interval, 0),
              case when coalesce(p_unit, 'week') = 'day' then 7 else 4 end
            ) * case when coalesce(p_unit, 'week') = 'week' then 7 else 1 end
          )
        - interval '1 hour'
  end;
$$;

-- ---------------------------------------------------------------------------
-- Session from the request (used by RLS policies + triggers)
-- ---------------------------------------------------------------------------

create or replace function public.chores_request_token()
returns text
language sql
stable
as $$
  select nullif(
    btrim(
      coalesce(
        nullif(current_setting('request.headers', true), '')::json ->> 'x-chores-session',
        ''
      )
    ),
    ''
  );
$$;

create or replace function public.chores_session_person_id()
returns text
language sql
stable
security definer
set search_path = public, extensions, pg_temp
as $$
  select s.person_id
  from public.chores_sessions s
  join public.people p on p.id = s.person_id
  where public.chores_request_token() is not null
    and s.token_hash = public.chores_token_hash(public.chores_request_token())
    and s.expires_at > now()
    and coalesce(p.active, true)
  limit 1;
$$;

create or replace function public.chores_session_role()
returns text
language sql
stable
security definer
set search_path = public, extensions, pg_temp
as $$
  select p.role
  from public.people p
  where p.id = public.chores_session_person_id();
$$;

-- ---------------------------------------------------------------------------
-- RPCs called by the Pages app
-- ---------------------------------------------------------------------------

-- Login picker: names + colours only (no password state).
create or replace function public.chores_login_people()
returns table (id text, display_name text, role text, color text)
language sql
stable
security definer
set search_path = public, extensions, pg_temp
as $$
  select p.id, p.display_name, p.role, to_jsonb(p) ->> 'color'
  from public.people p
  where coalesce(p.active, true)
  order by case p.role when 'parent' then 0 when 'child' then 1 else 2 end,
           lower(p.display_name);
$$;

create or replace function public.chores_login(
  p_person_id text,
  p_password text,
  p_user_agent text default null
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_person public.people%rowtype;
  v_account public.chores_accounts%rowtype;
  v_fails integer;
  v_lock timestamptz;
  v_token text;
  v_expires timestamptz := now() + interval '180 days';
begin
  select * into v_person
  from public.people
  where id = p_person_id and coalesce(active, true);
  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;

  select * into v_account
  from public.chores_accounts
  where person_id = v_person.id
  for update;
  if not found then
    insert into public.chores_accounts (person_id, password_hash, must_change_password)
    values (v_person.id, public.chores_hash_password('1234'), true)
    returning * into v_account;
  end if;

  if v_account.locked_until is not null and v_account.locked_until > now() then
    return jsonb_build_object(
      'ok', false,
      'error', 'locked',
      'retry_after_seconds', ceil(extract(epoch from v_account.locked_until - now()))
    );
  end if;

  -- Failed attempts are returned, not raised, so the counter update commits.
  if p_password is null
     or crypt(p_password, v_account.password_hash) <> v_account.password_hash then
    v_fails := v_account.failed_attempts + 1;
    v_lock := case
      when v_fails >= 5 then
        now() + least(interval '60 minutes', interval '5 minutes' * power(2, least(v_fails - 5, 4)))
      else null
    end;
    update public.chores_accounts
    set failed_attempts = v_fails,
        locked_until = v_lock,
        updated_at = now()
    where person_id = v_person.id;
    if v_lock is not null then
      return jsonb_build_object(
        'ok', false,
        'error', 'locked',
        'retry_after_seconds', ceil(extract(epoch from v_lock - now()))
      );
    end if;
    return jsonb_build_object(
      'ok', false,
      'error', 'invalid',
      'attempts_left', greatest(0, 5 - v_fails)
    );
  end if;

  update public.chores_accounts
  set failed_attempts = 0,
      locked_until = null,
      last_login_at = now(),
      updated_at = now()
  where person_id = v_person.id;

  delete from public.chores_sessions
  where person_id = v_person.id and expires_at <= now();

  v_token := encode(gen_random_bytes(32), 'hex');
  insert into public.chores_sessions (token_hash, person_id, expires_at, user_agent)
  values (public.chores_token_hash(v_token), v_person.id, v_expires, left(p_user_agent, 300));

  return jsonb_build_object(
    'ok', true,
    'token', v_token,
    'expires_at', v_expires,
    'must_change_password', v_account.must_change_password,
    'person', public.chores_person_json(v_person.id)
  );
end;
$$;

create or replace function public.chores_session(p_token text)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_session public.chores_sessions%rowtype;
  v_must boolean;
begin
  select s.* into v_session
  from public.chores_sessions s
  join public.people p on p.id = s.person_id
  where s.token_hash = public.chores_token_hash(p_token)
    and s.expires_at > now()
    and coalesce(p.active, true);
  if not found then
    return jsonb_build_object('ok', false, 'error', 'expired');
  end if;
  -- Sliding expiry, written at most hourly so polling stays read-only.
  if v_session.last_seen_at < now() - interval '1 hour' then
    update public.chores_sessions
    set last_seen_at = now(),
        expires_at = now() + interval '180 days'
    where token_hash = v_session.token_hash
    returning * into v_session;
  end if;
  select a.must_change_password into v_must
  from public.chores_accounts a
  where a.person_id = v_session.person_id;
  return jsonb_build_object(
    'ok', true,
    'expires_at', v_session.expires_at,
    'must_change_password', coalesce(v_must, true),
    'person', public.chores_person_json(v_session.person_id)
  );
end;
$$;

create or replace function public.chores_logout(p_token text)
returns jsonb
language sql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
  with gone as (
    delete from public.chores_sessions
    where token_hash = public.chores_token_hash(p_token)
    returning 1
  )
  select jsonb_build_object('ok', true, 'removed', (select count(*) from gone));
$$;

create or replace function public.chores_change_password(
  p_token text,
  p_current_password text,
  p_new_password text
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_person_id text;
  v_account public.chores_accounts%rowtype;
  v_problem text;
  v_fails integer;
  v_lock timestamptz;
begin
  select s.person_id into v_person_id
  from public.chores_sessions s
  where s.token_hash = public.chores_token_hash(p_token) and s.expires_at > now();
  if v_person_id is null then
    return jsonb_build_object('ok', false, 'error', 'expired');
  end if;

  select * into v_account
  from public.chores_accounts
  where person_id = v_person_id
  for update;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;
  if v_account.locked_until is not null and v_account.locked_until > now() then
    return jsonb_build_object(
      'ok', false,
      'error', 'locked',
      'retry_after_seconds', ceil(extract(epoch from v_account.locked_until - now()))
    );
  end if;
  if p_current_password is null
     or crypt(p_current_password, v_account.password_hash) <> v_account.password_hash then
    v_fails := v_account.failed_attempts + 1;
    v_lock := case
      when v_fails >= 5 then
        now() + least(interval '60 minutes', interval '5 minutes' * power(2, least(v_fails - 5, 4)))
      else null
    end;
    update public.chores_accounts
    set failed_attempts = v_fails, locked_until = v_lock, updated_at = now()
    where person_id = v_person_id;
    return jsonb_build_object('ok', false, 'error', 'wrong_current');
  end if;

  v_problem := public.chores_password_problem(p_new_password);
  if v_problem is not null then
    return jsonb_build_object('ok', false, 'error', 'weak', 'message', v_problem);
  end if;
  if p_new_password = '1234' then
    return jsonb_build_object('ok', false, 'error', 'weak', 'message', 'Pick something other than the default 1234.');
  end if;
  if p_new_password = p_current_password then
    return jsonb_build_object('ok', false, 'error', 'weak', 'message', 'New password must be different.');
  end if;

  update public.chores_accounts
  set password_hash = public.chores_hash_password(p_new_password),
      must_change_password = false,
      failed_attempts = 0,
      locked_until = null,
      password_changed_at = now(),
      updated_at = now()
  where person_id = v_person_id;

  -- Sign out this person's other devices; keep the one that changed it.
  delete from public.chores_sessions
  where person_id = v_person_id
    and token_hash <> public.chores_token_hash(p_token);

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.chores_reset_password(
  p_token text,
  p_person_id text,
  p_new_password text default null
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_caller text;
  v_password text := coalesce(nullif(p_new_password, ''), '1234');
  v_problem text;
begin
  select s.person_id into v_caller
  from public.chores_sessions s
  join public.people p on p.id = s.person_id
  where s.token_hash = public.chores_token_hash(p_token)
    and s.expires_at > now()
    and p.role = 'parent'
    and coalesce(p.active, true);
  if v_caller is null then
    return jsonb_build_object('ok', false, 'error', 'forbidden');
  end if;
  if not exists (select 1 from public.people where id = p_person_id) then
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;
  v_problem := public.chores_password_problem(v_password);
  if v_problem is not null then
    return jsonb_build_object('ok', false, 'error', 'weak', 'message', v_problem);
  end if;

  insert into public.chores_accounts (person_id, password_hash, must_change_password)
  values (p_person_id, public.chores_hash_password(v_password), v_password = '1234')
  on conflict (person_id) do update
  set password_hash = excluded.password_hash,
      must_change_password = excluded.must_change_password,
      failed_attempts = 0,
      locked_until = null,
      password_changed_at = now(),
      updated_at = now();

  delete from public.chores_sessions
  where person_id = p_person_id
    and token_hash <> public.chores_token_hash(p_token);

  return jsonb_build_object('ok', true, 'default_password', v_password = '1234');
end;
$$;

-- Parent-only: which accounts still use 1234 / are locked (for the People tab).
create or replace function public.chores_account_status(p_token text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, extensions, pg_temp
as $$
begin
  if not exists (
    select 1
    from public.chores_sessions s
    join public.people p on p.id = s.person_id
    where s.token_hash = public.chores_token_hash(p_token)
      and s.expires_at > now()
      and p.role = 'parent'
      and coalesce(p.active, true)
  ) then
    return jsonb_build_object('ok', false, 'error', 'forbidden');
  end if;
  return jsonb_build_object(
    'ok', true,
    'accounts', coalesce((
      select jsonb_agg(jsonb_build_object(
        'person_id', p.id,
        'must_change_password', coalesce(a.must_change_password, true),
        'locked_until', case when a.locked_until > now() then a.locked_until end,
        'last_login_at', a.last_login_at
      ) order by lower(p.display_name))
      from public.people p
      left join public.chores_accounts a on a.person_id = p.id
    ), '[]'::jsonb)
  );
end;
$$;

-- SQL editor only (execute revoked from the app roles below).
create or replace function public.chores_admin_reset_password(
  p_display_name text,
  p_new_password text default '1234'
)
returns text
language plpgsql
volatile
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_person_id text;
begin
  select id into v_person_id
  from public.people
  where lower(display_name) = lower(btrim(p_display_name));
  if v_person_id is null then
    raise exception 'No person named %', p_display_name;
  end if;
  if public.chores_password_problem(p_new_password) is not null then
    raise exception '%', public.chores_password_problem(p_new_password);
  end if;
  insert into public.chores_accounts (person_id, password_hash, must_change_password)
  values (v_person_id, public.chores_hash_password(p_new_password), p_new_password = '1234')
  on conflict (person_id) do update
  set password_hash = excluded.password_hash,
      must_change_password = excluded.must_change_password,
      failed_attempts = 0,
      locked_until = null,
      password_changed_at = now(),
      updated_at = now();
  delete from public.chores_sessions where person_id = v_person_id;
  return 'Password reset for ' || p_display_name;
end;
$$;

-- ---------------------------------------------------------------------------
-- Seed: every existing person gets password 1234 (hashed). Never overwrites.
-- ---------------------------------------------------------------------------

insert into public.chores_accounts (person_id, password_hash, must_change_password)
select p.id, public.chores_hash_password('1234'), true
from public.people p
where not exists (
  select 1 from public.chores_accounts a where a.person_id = p.id
);

-- New people (People tab → Add) get a 1234 account automatically.
create or replace function public.chores_people_after_insert()
returns trigger
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $$
begin
  insert into public.chores_accounts (person_id, password_hash, must_change_password)
  values (new.id, public.chores_hash_password('1234'), true)
  on conflict (person_id) do nothing;
  return new;
end;
$$;

drop trigger if exists chores_people_account on public.people;
create trigger chores_people_account
  after insert on public.people
  for each row execute function public.chores_people_after_insert();

-- Never demote / deactivate / delete the last active parent.
create or replace function public.chores_people_keep_a_parent()
returns trigger
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $$
begin
  if old.role = 'parent' and coalesce(old.active, true)
     and (tg_op = 'DELETE' or new.role <> 'parent' or not coalesce(new.active, true))
     and not exists (
       select 1 from public.people p
       where p.id <> old.id and p.role = 'parent' and coalesce(p.active, true)
     ) then
    raise exception 'Keep at least one parent — make someone else a parent first.'
      using errcode = '42501';
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

drop trigger if exists chores_people_keep_parent on public.people;
create trigger chores_people_keep_parent
  before update or delete on public.people
  for each row execute function public.chores_people_keep_a_parent();

-- ---------------------------------------------------------------------------
-- Child / other sessions: Mark-done path only (validated per column)
-- Runs for the anon role only; service_role (bot) and the SQL editor bypass.
-- ---------------------------------------------------------------------------

create or replace function public.chores_guard_task_instance()
returns trigger
language plpgsql
set search_path = public, extensions, pg_temp
as $$
declare
  v_role text;
  v_me text;
  v_tmpl public.task_templates%rowtype;
  v_old jsonb;
  v_new jsonb;
  v_old_hold timestamptz;
  v_new_hold timestamptz;
  v_lifecycle text[] := array[
    'status', 'assignee_person_id', 'assignee', 'assigned_at',
    'completed_at', 'opened_at', 'complete_by', 'reopen_count'
  ];
begin
  if tg_op = 'INSERT' then
    new.reopen_count := 0;
  elsif old.status = 'done' and new.status is distinct from 'done' then
    new.reopen_count := coalesce(old.reopen_count, 0) + 1;
  else
    new.reopen_count := coalesce(old.reopen_count, 0);
  end if;

  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;
  v_role := public.chores_session_role();
  if v_role = 'parent' then
    return new;
  end if;
  if v_role is null then
    raise exception 'Sign in to update chores.' using errcode = '42501';
  end if;
  v_me := public.chores_session_person_id();
  v_new := to_jsonb(new);

  if tg_op = 'INSERT' then
    select * into v_tmpl from public.task_templates where id = new.template_id;
    if not found
       or v_tmpl.active is false
       or coalesce(v_tmpl.kind, 'once') = 'once'
       or new.source is distinct from 'schedule'
       or new.status is distinct from 'waiting'
       or new.assignee_person_id is not null
       or new.completed_at is not null
       or (v_new ->> 'complete_by') is not null
       or new.parent_instance_id is not null then
      raise exception 'Only parents can add tasks.' using errcode = '42501';
    end if;
    if new.due_at is null
       or new.due_at < public.chores_min_next_due(
         v_tmpl.kind, v_tmpl.recurrence_interval, v_tmpl.recurrence_unit
       ) then
      raise exception 'The next cycle cannot be due that soon.' using errcode = '42501';
    end if;
    if exists (
      select 1 from public.task_instances i
      where i.template_id = new.template_id
        and i.status in ('noticed', 'open', 'assigned', 'waiting')
    ) then
      raise exception 'This chore already has a live cycle.' using errcode = '42501';
    end if;
    new.title := v_tmpl.title;
    return new;
  end if;

  v_old := to_jsonb(old);
  if (v_new - v_lifecycle) is distinct from (v_old - v_lifecycle) then
    raise exception 'Only parents can edit tasks.' using errcode = '42501';
  end if;
  if v_new = v_old then
    return new;
  end if;
  v_old_hold := (v_old ->> 'complete_by')::timestamptz;
  v_new_hold := (v_new ->> 'complete_by')::timestamptz;
  if v_new_hold is not null and v_new_hold is distinct from v_old_hold then
    raise exception 'Only parents can set complete-by times.' using errcode = '42501';
  end if;

  if new.status = 'done' then
    if old.status not in ('noticed', 'open', 'assigned', 'done') or new.completed_at is null then
      raise exception 'That task cannot be marked done.' using errcode = '42501';
    end if;
    if old.status = 'done'
       and (new.completed_at is distinct from old.completed_at
            or new.assignee_person_id is distinct from old.assignee_person_id) then
      raise exception 'Only parents can change finished tasks.' using errcode = '42501';
    end if;
    if new.assignee_person_id is distinct from old.assignee_person_id
       and new.assignee_person_id is distinct from v_me then
      raise exception 'You can only mark tasks done as yourself.' using errcode = '42501';
    end if;
    return new;
  end if;

  if old.status = 'done' then
    raise exception 'Only parents can reopen tasks.' using errcode = '42501';
  end if;

  if new.status = 'open' then
    if new.completed_at is not null
       or (new.assignee_person_id is not null
           and new.assignee_person_id is distinct from old.assignee_person_id) then
      raise exception 'Only parents can assign tasks.' using errcode = '42501';
    end if;
    if old.status = 'waiting' then
      if old.due_at is null or old.due_at > now() + interval '5 minutes' then
        raise exception 'This task is still resting.' using errcode = '42501';
      end if;
      return new;
    end if;
    if old.status in ('noticed', 'open', 'assigned') then
      if old.assignee_person_id is not null
         and new.assignee_person_id is null
         and (v_old_hold is null or v_old_hold > now() + interval '5 minutes') then
        raise exception 'Only parents can unassign tasks.' using errcode = '42501';
      end if;
      return new;
    end if;
    raise exception 'Only parents can change that task.' using errcode = '42501';
  end if;

  if new.status = 'retired' then
    if old.status not in ('noticed', 'open', 'assigned', 'waiting')
       or old.template_id is null
       or not exists (
         select 1 from public.task_instances i
         where i.template_id = old.template_id
           and i.id <> old.id
           and (
             i.status in ('noticed', 'open', 'assigned', 'waiting')
             or (
               old.status in ('noticed', 'open', 'assigned')
               and i.status = 'done'
               and i.completed_at > now() - interval '15 minutes'
             )
           )
       ) then
      raise exception 'Only parents can delete tasks.' using errcode = '42501';
    end if;
    return new;
  end if;

  if new.status = old.status
     and new.assignee_person_id is not distinct from old.assignee_person_id then
    return new;
  end if;
  raise exception 'Only parents can change that task.' using errcode = '42501';
end;
$$;

drop trigger if exists chores_guard_task_instance on public.task_instances;
create trigger chores_guard_task_instance
  before insert or update on public.task_instances
  for each row execute function public.chores_guard_task_instance();

create or replace function public.chores_guard_completion_event()
returns trigger
language plpgsql
set search_path = public, extensions, pg_temp
as $$
declare
  v_role text;
  v_me text;
  v_inst public.task_instances%rowtype;
  v_points integer;
  v_prior integer;
  v_new jsonb;
  v_old jsonb;
begin
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;
  v_role := public.chores_session_role();
  if v_role = 'parent' then
    return new;
  end if;
  if v_role is null then
    raise exception 'Sign in to update chores.' using errcode = '42501';
  end if;
  v_me := public.chores_session_person_id();
  v_new := to_jsonb(new);

  if tg_op = 'UPDATE' then
    v_old := to_jsonb(old);
    -- Only shortening proof-photo retention (next completion of a template).
    if (v_new - 'proof_expires_at') is distinct from (v_old - 'proof_expires_at')
       or new.proof_expires_at is null
       or (old.proof_expires_at is not null and new.proof_expires_at > old.proof_expires_at) then
      raise exception 'Only parents can change completions.' using errcode = '42501';
    end if;
    return new;
  end if;

  if new.person_id is distinct from v_me then
    raise exception 'You can only mark tasks done as yourself.' using errcode = '42501';
  end if;
  if (v_new ->> 'share_of_completion_id') is not null then
    raise exception 'Only parents can share points.' using errcode = '42501';
  end if;
  select * into v_inst from public.task_instances where id = new.instance_id;
  if not found or v_inst.status is distinct from 'done' then
    raise exception 'Mark the task done first.' using errcode = '42501';
  end if;
  if new.template_id is distinct from v_inst.template_id then
    raise exception 'Completion does not match the task.' using errcode = '42501';
  end if;
  select count(*) into v_prior
  from public.completion_events c
  where c.instance_id = new.instance_id
    and (to_jsonb(c) ->> 'share_of_completion_id') is null;
  if v_prior > coalesce(v_inst.reopen_count, 0) then
    raise exception 'This task was already marked done.' using errcode = '42501';
  end if;
  select t.points into v_points from public.task_templates t where t.id = v_inst.template_id;
  v_points := greatest(0, coalesce(v_points, 1));
  if new.assessment_status = 'approved' then
    if new.points_awarded is distinct from v_points
       or (new.assessed_by_person_id is not null and new.assessed_by_person_id is distinct from v_me) then
      raise exception 'Points must match the task.' using errcode = '42501';
    end if;
  elsif new.assessment_status = 'pending' then
    if new.points_awarded is not null or new.assessed_by_person_id is not null then
      raise exception 'Only parents can assess completions.' using errcode = '42501';
    end if;
  else
    raise exception 'Only parents can assess completions.' using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists chores_guard_completion_event on public.completion_events;
create trigger chores_guard_completion_event
  before insert or update on public.completion_events
  for each row execute function public.chores_guard_completion_event();

-- ---------------------------------------------------------------------------
-- Session-scoped RLS. Replaces every policy on the chores tables (including
-- the open *_anon_* ones from schema.sql and the paste-only slices). Those
-- slices call this function at the end so re-pasting them cannot reopen access.
-- ---------------------------------------------------------------------------

create or replace function public.chores_apply_account_policies()
returns void
language plpgsql
set search_path = public, extensions, pg_temp
as $$
declare
  v_table text;
  v_policy record;
begin
  foreach v_table in array array[
    'chores', 'people', 'task_templates', 'task_instances', 'completion_events',
    'household_meta', 'points_history', 'points_adjustments',
    'share_negotiations', 'share_allocations'
  ] loop
    if to_regclass('public.' || v_table) is null then
      continue;
    end if;
    execute format('alter table public.%I enable row level security', v_table);
    for v_policy in
      select policyname from pg_policies
      where schemaname = 'public' and tablename = v_table
    loop
      execute format('drop policy %I on public.%I', v_policy.policyname, v_table);
    end loop;
    execute format('revoke all on table public.%I from anon, authenticated', v_table);
    execute format('grant select, insert, update, delete on table public.%I to anon', v_table);
    execute format('grant all on table public.%I to service_role', v_table);
    execute format(
      'create policy %I on public.%I for select to anon using ((select public.chores_session_role()) is not null)',
      v_table || '_session_select', v_table
    );
    execute format(
      'create policy %I on public.%I for all to anon using ((select public.chores_session_role()) = ''parent'') with check ((select public.chores_session_role()) = ''parent'')',
      v_table || '_parent_write', v_table
    );
  end loop;

  create policy task_instances_member_insert on public.task_instances
    for insert to anon
    with check ((select public.chores_session_role()) in ('child', 'other'));
  create policy task_instances_member_update on public.task_instances
    for update to anon
    using ((select public.chores_session_role()) in ('child', 'other'))
    with check ((select public.chores_session_role()) in ('child', 'other'));
  create policy completion_events_member_insert on public.completion_events
    for insert to anon
    with check ((select public.chores_session_role()) in ('child', 'other'));
  create policy completion_events_member_update on public.completion_events
    for update to anon
    using ((select public.chores_session_role()) in ('child', 'other'))
    with check ((select public.chores_session_role()) in ('child', 'other'));
  if to_regclass('public.chores') is not null then
    -- Legacy flat board mirror (status / assignee) written by Mark done.
    create policy chores_member_update on public.chores
      for update to anon
      using ((select public.chores_session_role()) is not null)
      with check ((select public.chores_session_role()) is not null);
  end if;
end;
$$;

select public.chores_apply_account_policies();

-- ---------------------------------------------------------------------------
-- Function privileges (Supabase grants EXECUTE on new public functions to anon)
-- ---------------------------------------------------------------------------

revoke all on function public.chores_hash_password(text) from public, anon, authenticated;
revoke all on function public.chores_token_hash(text) from public, anon, authenticated;
revoke all on function public.chores_password_problem(text) from public, anon, authenticated;
revoke all on function public.chores_person_json(text) from public, anon, authenticated;
revoke all on function public.chores_min_next_due(text, integer, text) from public, anon, authenticated;
revoke all on function public.chores_admin_reset_password(text, text) from public, anon, authenticated;
revoke all on function public.chores_apply_account_policies() from public, anon, authenticated;
revoke all on function public.chores_people_after_insert() from public, anon, authenticated;
revoke all on function public.chores_people_keep_a_parent() from public, anon, authenticated;

grant execute on function public.chores_min_next_due(text, integer, text) to anon, authenticated;
grant execute on function public.chores_request_token() to anon, authenticated;
grant execute on function public.chores_session_person_id() to anon, authenticated;
grant execute on function public.chores_session_role() to anon, authenticated;
grant execute on function public.chores_login_people() to anon, authenticated;
grant execute on function public.chores_login(text, text, text) to anon, authenticated;
grant execute on function public.chores_session(text) to anon, authenticated;
grant execute on function public.chores_logout(text) to anon, authenticated;
grant execute on function public.chores_change_password(text, text, text) to anon, authenticated;
grant execute on function public.chores_reset_password(text, text, text) to anon, authenticated;
grant execute on function public.chores_account_status(text) to anon, authenticated;

notify pgrst, 'reload schema';

-- Roles in effect (check, then adjust with UPDATE … SET role = …):
select display_name, role from public.people order by role, display_name;

-- Optional realtime (UI also polls every ~10s):
-- alter publication supabase_realtime add table public.chores;
-- alter publication supabase_realtime add table public.task_instances;
