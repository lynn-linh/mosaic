-- Usage-only records for the MERQ Proxy Edition A/B prototype.
-- Run once in Supabase > SQL Editor. No answers are ever stored here.

create table if not exists public.usage_events (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  session_id       uuid        not null,
  variant          text        not null check (variant in ('a', 'b')),
  event            text        not null check (event in ('started', 'completed')),
  resumed          boolean,
  duration_seconds integer     check (duration_seconds between 0 and 604800),
  answered_count   smallint    check (answered_count between 0 and 100),
  declined_count   smallint    check (declined_count between 0 and 100),
  skipped_count    smallint    check (skipped_count between 0 and 100)
);

-- Visitors (the public "anon" key in the page) may add rows but never read, change or delete them.
alter table public.usage_events enable row level security;

drop policy if exists "anon can insert usage" on public.usage_events;
create policy "anon can insert usage"
  on public.usage_events for insert
  to anon
  with check (true);

revoke select, update, delete on public.usage_events from anon, authenticated;
grant insert on public.usage_events to anon;

-- Handy summary for the paper: run in the SQL Editor (as the project owner).
create or replace view public.usage_summary
with (security_invoker = true) as
select
  variant,
  count(distinct session_id) filter (where event = 'started')   as started,
  count(distinct session_id) filter (where event = 'completed') as completed,
  round(100.0 * count(distinct session_id) filter (where event = 'completed')
        / nullif(count(distinct session_id) filter (where event = 'started'), 0), 1) as completion_rate_pct,
  percentile_cont(0.5) within group (order by duration_seconds)
    filter (where event = 'completed' and not coalesce(resumed, false)) / 60.0 as median_minutes_uninterrupted,
  round(avg(skipped_count)  filter (where event = 'completed'), 1) as avg_skipped,
  round(avg(declined_count) filter (where event = 'completed'), 1) as avg_prefer_not_to_say
from public.usage_events
group by variant;

revoke all on public.usage_summary from anon, authenticated;
