-- Supabase Migration: contact_enquiries with strict Row Level Security
create extension if not exists "pgcrypto";

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  category text not null default 'General',
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;

-- Public users cannot read, update, or delete enquiries.
-- Server route (/api/contact) inserts using SUPABASE_SERVICE_ROLE_KEY.
