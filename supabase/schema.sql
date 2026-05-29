-- Flowboard — Supabase schema (optional cloud sync)
-- Run this in the Supabase SQL editor, then set the two NEXT_PUBLIC_SUPABASE_*
-- env vars to switch the board from localStorage to a real database.

create table if not exists public.columns (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  title      text not null,
  position   int  not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.cards (
  id          uuid primary key default gen_random_uuid(),
  column_id   uuid not null references public.columns (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  title       text not null,
  description text,
  priority    text not null default 'Medium',
  labels      text[] not null default '{}',
  assignee    text,
  due         text,
  position    int  not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists cards_column_idx on public.cards (column_id, position);

alter table public.columns enable row level security;
alter table public.cards   enable row level security;

create policy "own columns" on public.columns
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own cards" on public.cards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
