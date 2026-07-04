-- ══════════════════════════════════════════════════════════════
-- CSENow — Supabase schema
-- Run this once in the Supabase SQL Editor (Dashboard → SQL → New query).
-- Then run seed.sql to insert the 4 default programs.
-- ══════════════════════════════════════════════════════════════

-- ---------- TABLES ----------

create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  type        text not null check (type in ('ca','editorial','answer','essay','pyq','mcq')),
  title       text not null,
  post_date   date not null,
  author      text not null default 'CSENow Team',
  cats        text[] not null default '{}',
  blocks      jsonb  not null default '[]',
  questions   jsonb  not null default '[]',
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);
create index if not exists posts_type_idx on public.posts (type);
create index if not exists posts_date_idx on public.posts (post_date desc);

create table if not exists public.programs (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  dur         text not null default '',
  price       integer not null,
  orig_price  integer,
  tagline     text not null default '',
  cat         text not null default 'mains' check (cat in ('mains','prelims','complete','interview')),
  badge       text not null default '',
  feats       text[] not null default '{}',
  pdf_id      uuid,
  created_at  timestamptz not null default now()
);

create table if not exists public.pdfs (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  file_name    text not null,
  size         integer not null default 0,
  storage_path text not null,
  program_id   uuid references public.programs(id) on delete set null,
  created_at   timestamptz not null default now()
);

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  first_name  text not null default '',
  last_name   text not null default '',
  email       text not null default '',
  phone       text not null default '',
  stage       text not null default '',
  message     text not null default '',
  created_at  timestamptz not null default now()
);

-- ---------- ROW LEVEL SECURITY ----------
-- Public content (posts/programs/pdfs): anon may SELECT only.
-- All writes happen server-side via the service-role key, which bypasses RLS.
-- Enquiries: anon may INSERT (public contact form) but NOT read.

alter table public.posts     enable row level security;
alter table public.programs  enable row level security;
alter table public.pdfs      enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "posts public read"    on public.posts;
drop policy if exists "programs public read" on public.programs;
drop policy if exists "pdfs public read"     on public.pdfs;
drop policy if exists "enquiries insert"     on public.enquiries;

create policy "posts public read"    on public.posts     for select to anon, authenticated using (published = true);
create policy "programs public read" on public.programs  for select to anon, authenticated using (true);
create policy "pdfs public read"     on public.pdfs      for select to anon, authenticated using (true);
create policy "enquiries insert"     on public.enquiries for insert to anon, authenticated with check (true);

-- ---------- STORAGE (brochures bucket, public read) ----------
insert into storage.buckets (id, name, public)
values ('brochures', 'brochures', true)
on conflict (id) do update set public = true;

drop policy if exists "brochures public read" on storage.objects;
create policy "brochures public read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'brochures');
