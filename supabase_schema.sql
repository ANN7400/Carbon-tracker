-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query)
-- before deploying. This sets up the table and Row Level Security so
-- each user can only see and edit their own entries.

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_type text not null,
  amount numeric not null,
  co2_kg numeric not null,
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);

create index if not exists entries_user_date_idx
  on public.entries (user_id, entry_date);

alter table public.entries enable row level security;

create policy "Users can view their own entries"
  on public.entries for select
  using (auth.uid() = user_id);

create policy "Users can insert their own entries"
  on public.entries for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own entries"
  on public.entries for delete
  using (auth.uid() = user_id);
