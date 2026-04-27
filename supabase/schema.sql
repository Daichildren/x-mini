-- x-mini schema
-- Supabase SQL Editor で実行してください

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(content) > 0 and char_length(content) <= 280),
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx on posts (created_at desc);

alter table posts enable row level security;

drop policy if exists "read all" on posts;
create policy "read all" on posts
  for select using (true);

drop policy if exists "insert own" on posts;
create policy "insert own" on posts
  for insert with check (auth.uid() = user_id);

drop policy if exists "delete own" on posts;
create policy "delete own" on posts
  for delete using (auth.uid() = user_id);
