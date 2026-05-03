create table public.dashboard_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('signup', 'order', 'pageview', 'error', 'review')),
  value numeric not null default 1,
  source text not null default 'direct',
  created_at timestamptz not null default now()
);

alter publication supabase_realtime add table public.dashboard_events;

alter table public.dashboard_events enable row level security;

create policy "Anyone can read dashboard events"
  on public.dashboard_events for select
  to anon, authenticated
  using (true);

create policy "Anyone can insert dashboard events"
  on public.dashboard_events for insert
  to anon, authenticated
  with check (true);