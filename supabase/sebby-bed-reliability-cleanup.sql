-- Paste into School Compass Supabase → SQL → New query → Run.
-- Safe to re-run. Pages client also heals pending approvals, retires superseded
-- open cycles, and reseeds missing recurring cycles after this PR deploys.
--
-- Live findings (2026-11-30):
-- - Daily "Make Sebby's bed" tmpl_mwxrbgvn_py3xiq was soft-deleted (active=false)
--   after Mark done, so scheduleNext skipped / waiting was retired → missing from Open.
-- - Once template tmpl_mv6fq5hj_u3z8ms remains done; keep it inactive to avoid dup titles.
-- - Some Mark done rows landed as assessment_status=pending (stale PWA / older clients).
-- - Leftover assigned Theo beds (older than a newer completion) blocked next-day waiting.

-- 1) Approve Sebby's daily bed template; deactivate the old once copy.
update public.task_templates
set active = true,
    kind = 'daily',
    cooldown_days = coalesce(cooldown_days, 1),
    recurrence_interval = coalesce(recurrence_interval, 1),
    recurrence_unit = coalesce(recurrence_unit, 'day'),
    points = coalesce(points, 1)
where id = 'tmpl_mwxrbgvn_py3xiq';

update public.task_templates
set active = false
where id = 'tmpl_mv6fq5hj_u3z8ms';

-- 2) Ensure one live cycle for Sebby's daily (open if due, else waiting).
--    Idempotent: skips when noticed/open/assigned/waiting already exists.
with latest_done as (
  select completed_at
  from public.task_instances
  where template_id = 'tmpl_mwxrbgvn_py3xiq'
    and status = 'done'
    and completed_at is not null
  order by completed_at desc nulls last
  limit 1
),
due as (
  select
    case
      when latest_done.completed_at is null then now()
      else date_trunc('day', latest_done.completed_at + interval '1 day')
    end as due_at
  from (select 1) _
  left join latest_done on true
)
insert into public.task_instances (
  id,
  template_id,
  title,
  estimated_minutes,
  status,
  opened_at,
  due_at,
  source,
  created_at
)
select
  'inst_sebby_bed_live_' || to_char(now() at time zone 'utc', 'YYYYMMDD'),
  t.id,
  t.title,
  coalesce(t.estimated_minutes, 10),
  case
    when d.due_at <= now() then 'open'
    else 'waiting'
  end,
  now(),
  d.due_at,
  'schedule',
  now()
from public.task_templates t
cross join due d
where t.id = 'tmpl_mwxrbgvn_py3xiq'
  and t.active = true
  and not exists (
    select 1
    from public.task_instances i
    where i.template_id = 'tmpl_mwxrbgvn_py3xiq'
      and i.status in ('noticed', 'open', 'assigned', 'waiting')
  );

-- 3) Auto-approve leftover pending completions that have a person (admin UI mode).
--    assessed_at = completed_at so weekly scoreboard windows stay correct.
update public.completion_events ce
set
  assessment_status = 'approved',
  points_awarded = coalesce(
    ce.points_awarded,
    (
      select coalesce(t.points, 1)
      from public.task_templates t
      where t.id = ce.template_id
    ),
    1
  ),
  assessed_at = coalesce(ce.assessed_at, ce.completed_at, now()),
  assessed_by_person_id = coalesce(ce.assessed_by_person_id, ce.person_id)
where ce.assessment_status = 'pending'
  and ce.person_id is not null;

-- 4) Retire open/assigned/noticed cycles superseded by a newer completion
--    (keeps tomorrow's waiting instead of killing it on load).
with latest_done as (
  select
    template_id,
    max(completed_at) as completed_at
  from public.task_instances
  where template_id is not null
    and status = 'done'
    and completed_at is not null
  group by template_id
)
update public.task_instances ti
set status = 'retired'
from latest_done d
where ti.template_id = d.template_id
  and ti.status in ('noticed', 'open', 'assigned')
  and ti.created_at <= d.completed_at;

-- 5) Classic one-open-cycle dedupe (keep newest open-like; retire extra + waiting).
with ranked as (
  select
    id,
    row_number() over (
      partition by template_id
      order by created_at desc nulls last, id desc
    ) as rn
  from public.task_instances
  where template_id is not null
    and status in ('noticed', 'open', 'assigned')
)
update public.task_instances ti
set status = 'retired'
from ranked r
where ti.id = r.id
  and r.rn > 1;

update public.task_instances w
set status = 'retired'
where w.status = 'waiting'
  and w.template_id is not null
  and exists (
    select 1
    from public.task_instances o
    where o.template_id = w.template_id
      and o.status in ('noticed', 'open', 'assigned')
  );

with waiting_ranked as (
  select
    id,
    row_number() over (
      partition by template_id
      order by created_at desc nulls last, id desc
    ) as rn
  from public.task_instances
  where template_id is not null
    and status = 'waiting'
)
update public.task_instances ti
set status = 'retired'
from waiting_ranked r
where ti.id = r.id
  and r.rn > 1;
