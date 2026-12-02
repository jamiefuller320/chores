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


-- Optional realtime (UI also polls every ~10s):
-- alter publication supabase_realtime add table public.chores;
-- alter publication supabase_realtime add table public.task_instances;
