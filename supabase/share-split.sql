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

-- When accounts.sql is installed, put the session-scoped policies back
-- (the open anon policies above would otherwise re-open writes).
do $$
begin
  if to_regprocedure('public.chores_apply_account_policies()') is not null then
    perform public.chores_apply_account_policies();
  end if;
end $$;
