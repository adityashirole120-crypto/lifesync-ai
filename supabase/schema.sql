-- LifeSync AI — Supabase schema
-- Run this in the Supabase SQL editor (or via `supabase db push`)

create extension if not exists "uuid-ossp";

-- USERS (extends Supabase auth.users with profile data)
create table if not exists public.users (
  id uuid primary key default uuid_generate_v4(),
  auth_id uuid references auth.users(id) on delete cascade,
  name text not null,
  email text unique not null,
  risk_profile text default 'medium',       -- low | medium | high
  engagement_score int default 50,          -- 0-100, updated by Behavior Agent
  created_at timestamptz default now()
);

-- EVENTS (Event Detection Agent output)
create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  event_type text not null,                 -- salary_credit | travel_booked | bill_due | birthday | life_event ...
  payload jsonb default '{}',
  event_time timestamptz default now()
);

-- RECOMMENDATIONS (Decision + Personalization Agent output)
create table if not exists public.recommendations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  event_id uuid references public.events(id) on delete set null,
  recommendation text not null,
  channel text default 'dashboard',         -- dashboard | email | whatsapp | push
  status text default 'pending',            -- pending | sent | opened | clicked | dismissed
  created_at timestamptz default now()
);

-- AGENT LOGS (every agent action, for the live timeline UI)
create table if not exists public.agent_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  agent_name text not null,                 -- behavior | event_detection | decision | personalization | learning
  action text not null,
  details jsonb default '{}',
  timestamp timestamptz default now()
);

-- Row Level Security
alter table public.users enable row level security;
alter table public.events enable row level security;
alter table public.recommendations enable row level security;
alter table public.agent_logs enable row level security;

create policy "Users see only their own row" on public.users
  for select using (auth.uid() = auth_id);

create policy "Users see only their own events" on public.events
  for select using (auth.uid() = (select auth_id from public.users where id = user_id));

create policy "Users see only their own recommendations" on public.recommendations
  for select using (auth.uid() = (select auth_id from public.users where id = user_id));

create policy "Users see only their own agent logs" on public.agent_logs
  for select using (auth.uid() = (select auth_id from public.users where id = user_id));

-- Helpful indexes
create index if not exists idx_events_user on public.events(user_id);
create index if not exists idx_recs_user on public.recommendations(user_id);
create index if not exists idx_logs_user_time on public.agent_logs(user_id, timestamp desc);
