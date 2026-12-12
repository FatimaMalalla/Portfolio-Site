-- ============================================================================
-- Portfolio database schema
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to re-run: it skips anything that already exists.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Admins: only users listed here can upload or edit anything.
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

drop policy if exists "Admins can see their own row" on public.admins;
create policy "Admins can see their own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- ---------------------------------------------------------------------------
-- Items: software projects, design case studies, sketches and paintings.
-- ---------------------------------------------------------------------------
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('software', 'design', 'sketchbook', 'paintings')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  summary text not null default '',
  body text not null default '',
  cover_url text,
  cover_alt text not null default '',
  images jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  year int,
  role text not null default '',
  medium text not null default '',
  dimensions text not null default '',
  repo_url text not null default '',
  live_url text not null default '',
  figma_url text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category, slug)
);
alter table public.items enable row level security;

drop policy if exists "Anyone can read published items" on public.items;
create policy "Anyone can read published items" on public.items
  for select using (published = true);

drop policy if exists "Admin can read all items" on public.items;
create policy "Admin can read all items" on public.items
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "Admin can insert items" on public.items;
create policy "Admin can insert items" on public.items
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Admin can update items" on public.items;
create policy "Admin can update items" on public.items
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Admin can delete items" on public.items;
create policy "Admin can delete items" on public.items
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Profile: one row (id = 1) holding About-page content and links.
-- ---------------------------------------------------------------------------
create table if not exists public.profile (
  id int primary key default 1 check (id = 1),
  name text not null default 'Fatema Malalla',
  tagline text not null default 'Developer · Designer · Artist',
  intro text not null default '',
  bio text not null default '',
  avatar_url text,
  resume_url text,
  email text not null default '',
  location text not null default '',
  socials jsonb not null default '[]'::jsonb,
  skills text[] not null default '{}',
  tools text[] not null default '{}'
);
alter table public.profile enable row level security;
insert into public.profile (id) values (1) on conflict (id) do nothing;

drop policy if exists "Anyone can read the profile" on public.profile;
create policy "Anyone can read the profile" on public.profile for select using (true);

drop policy if exists "Admin can update the profile" on public.profile;
create policy "Admin can update the profile" on public.profile
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Messages from the contact form: anyone can send, only the admin can read.
-- ---------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 10 and 5000),
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;

drop policy if exists "Anyone can send a message" on public.messages;
create policy "Anyone can send a message" on public.messages
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin can read messages" on public.messages;
create policy "Admin can read messages" on public.messages
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "Admin can delete messages" on public.messages;
create policy "Admin can delete messages" on public.messages
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Table access for the website's API roles. Newer Supabase projects don't grant
-- these automatically. The Row Level Security policies above still decide
-- which rows each person can read or change.
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

grant select on public.items, public.profile to anon, authenticated;
grant insert, update, delete on public.items to authenticated;
grant update on public.profile to authenticated;

grant insert on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;

grant select on public.admins to authenticated;

-- ---------------------------------------------------------------------------
-- Storage: public "media" bucket. Anyone can view files, only the admin can upload.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 15728640) -- 15 MB per file
on conflict (id) do update set public = true;

drop policy if exists "Admin can upload media" on storage.objects;
create policy "Admin can upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "Admin can update media" on storage.objects;
create policy "Admin can update media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "Admin can delete media" on storage.objects;
create policy "Admin can delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));

-- ============================================================================
-- LAST STEP: make yourself the admin.
-- 1. Authentication → Users → Add user → create your account (email + password).
-- 2. Replace the email below with yours and run just this statement:
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'you@example.com';
-- ============================================================================
