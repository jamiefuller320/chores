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
