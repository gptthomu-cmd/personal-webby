-- THOMU Digital Universe — Initial Supabase Schema
-- Run this in Supabase SQL Editor or via Supabase MCP migration

create extension if not exists "pgcrypto";

-- 1. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text not null,
  description text not null,
  category text not null,
  status text not null,
  technologies text[] not null default '{}',
  objectives text[] not null default '{}',
  features text[] not null default '{}',
  timeline text not null default '',
  featured boolean not null default false,
  accent text not null default 'cyan',
  visual_pattern text not null default 'orbital',
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Ventures
create table if not exists public.ventures (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  role text not null,
  sector text not null,
  summary text not null,
  focus_areas text[] not null default '{}',
  tech_integration text not null default '',
  status text not null,
  accent text not null default 'gold',
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Ideas
create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  idea_date text not null,
  status text not null,
  potential_impact text not null,
  notes text[] not null default '{}',
  accent text not null default 'cyan',
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Insights / Blog Articles
create table if not exists public.insights (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  category text not null,
  tags text[] not null default '{}',
  published_at date not null default current_date,
  reading_time text not null default '3 min read',
  accent text not null default 'cyan',
  content text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Journey Milestones
create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  period text not null,
  title text not null,
  category text not null,
  description text not null,
  verified boolean not null default true,
  accent text not null default 'cyan',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Public Resources
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  category text not null,
  description text not null,
  notes text,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Contact Enquiries (Private — write via server-side API only)
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_type text not null default 'General',
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security on all tables
alter table public.projects enable row level security;
alter table public.ventures enable row level security;
alter table public.ideas enable row level security;
alter table public.insights enable row level security;
alter table public.milestones enable row level security;
alter table public.resources enable row level security;
alter table public.contact_enquiries enable row level security;

-- Public read-only policies for public content
create policy "Public can view public projects"
  on public.projects for select using (is_public = true);

create policy "Public can view public ventures"
  on public.ventures for select using (is_public = true);

create policy "Public can view public ideas"
  on public.ideas for select using (is_public = true);

create policy "Public can view published insights"
  on public.insights for select using (published = true);

create policy "Public can view milestones"
  on public.milestones for select using (true);

create policy "Public can view public resources"
  on public.resources for select using (is_public = true);

-- Note: contact_enquiries has NO public select/insert/update/delete policies;
-- writes happen exclusively through the server-side API using SUPABASE_SERVICE_ROLE_KEY.
