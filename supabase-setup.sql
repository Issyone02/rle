-- RLE website: tables, security rules and file storage.
-- Paste this whole file into Supabase > SQL Editor > Run. It is safe to run again.

create table if not exists public.projects (
  id bigint generated always as identity primary key, created_at timestamptz default now(), sort int default 0,
  title text not null check (char_length(title) <= 120), location text not null check (char_length(location) <= 120),
  start_date date, end_date date, description text check (char_length(description) <= 2000),
  video_url text, image_url text);
create table if not exists public.gallery (
  id bigint generated always as identity primary key, created_at timestamptz default now(), sort int default 0,
  category text not null check (char_length(category) <= 40), title text not null check (char_length(title) <= 120),
  image_url text not null);
create table if not exists public.team (
  id bigint generated always as identity primary key, created_at timestamptz default now(), sort int default 0,
  name text not null check (char_length(name) <= 100), role text not null check (char_length(role) <= 100),
  bio text check (char_length(bio) <= 2000), photo_url text);

-- Rules that protect the content (these run on the database, so nobody can skip them):
--  * two team members cannot have the same name, and two projects cannot have the same title
--  * only one team member can be marked "show first" (the CEO or main leader)
alter table public.team add column if not exists is_leader boolean not null default false;
create unique index if not exists team_name_unique on public.team (lower(btrim(name)));
create unique index if not exists team_one_leader on public.team (is_leader) where is_leader;
create unique index if not exists projects_title_unique on public.projects (lower(btrim(title)));

-- Permissions: lets the website (anon) read, and a signed-in admin (authenticated) add, change and delete.
-- Newer Supabase projects do not give these automatically, and without them you see "permission denied for table".
grant usage on schema public to anon, authenticated;
grant select on public.projects, public.gallery, public.team to anon, authenticated;
grant insert, update, delete on public.projects, public.gallery, public.team to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Security: everyone can read; only a signed-in admin can add, change or delete.
do $$ declare t text; begin
  foreach t in array array['projects','gallery','team'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "read" on public.%I', t);
    execute format('drop policy if exists "add" on public.%I', t);
    execute format('drop policy if exists "change" on public.%I', t);
    execute format('drop policy if exists "remove" on public.%I', t);
    execute format('create policy "read" on public.%I for select using (true)', t);
    execute format('create policy "add" on public.%I for insert to authenticated with check (true)', t);
    execute format('create policy "change" on public.%I for update to authenticated using (true) with check (true)', t);
    execute format('create policy "remove" on public.%I for delete to authenticated using (true)', t);
  end loop;
end $$;

-- Files: one public bucket. Only pictures and videos, up to 50 MB each.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/webm'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "view media" on storage.objects;
drop policy if exists "upload media" on storage.objects;
drop policy if exists "delete media" on storage.objects;
create policy "view media" on storage.objects for select using (bucket_id = 'media');
create policy "upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');

-- Newsletter: anyone can sign up (insert only). Only the signed-in admin can read or remove the list.
create table if not exists public.subscribers (
  id bigint generated always as identity primary key, created_at timestamptz default now(),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'));
create unique index if not exists subscribers_email_unique on public.subscribers (lower(btrim(email)));
alter table public.subscribers enable row level security;
drop policy if exists "join" on public.subscribers;
drop policy if exists "admin read" on public.subscribers;
drop policy if exists "admin remove" on public.subscribers;
create policy "join" on public.subscribers for insert to anon, authenticated with check (true);
create policy "admin read" on public.subscribers for select to authenticated using (true);
create policy "admin remove" on public.subscribers for delete to authenticated using (true);
grant insert on public.subscribers to anon, authenticated;
grant select, delete on public.subscribers to authenticated;
grant usage on all sequences in schema public to anon;

-- Newsletter issues: the public can read published issues; only the signed-in admin can add, edit or delete.
create table if not exists public.newsletters (
  id bigint generated always as identity primary key, created_at timestamptz default now(),
  issue_date date not null default current_date,
  title text not null check (char_length(title) <= 150), summary text not null check (char_length(summary) <= 400),
  body text not null check (char_length(body) <= 10000), cover_url text, published boolean not null default false);
create unique index if not exists newsletters_title_unique on public.newsletters (lower(btrim(title)));
alter table public.newsletters enable row level security;
drop policy if exists "read published" on public.newsletters;
drop policy if exists "admin read all" on public.newsletters;
drop policy if exists "add" on public.newsletters;
drop policy if exists "change" on public.newsletters;
drop policy if exists "remove" on public.newsletters;
create policy "read published" on public.newsletters for select to anon, authenticated using (published);
create policy "admin read all" on public.newsletters for select to authenticated using (true);
create policy "add" on public.newsletters for insert to authenticated with check (true);
create policy "change" on public.newsletters for update to authenticated using (true) with check (true);
create policy "remove" on public.newsletters for delete to authenticated using (true);
grant select on public.newsletters to anon, authenticated;
grant insert, update, delete on public.newsletters to authenticated;
grant usage on all sequences in schema public to authenticated;

-- These are the sql queries for the project