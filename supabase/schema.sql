create extension if not exists "pgcrypto";

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  course text not null,
  status text not null default 'new'
);

create table if not exists public.company_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text not null,
  phone text not null,
  "teamSize" text not null,
  goals text not null,
  status text not null default 'new'
);

alter table public.bookings enable row level security;
alter table public.company_leads enable row level security;

create policy "Public can create bookings"
on public.bookings
for insert
to anon, authenticated
with check (true);

create policy "Public can create company leads"
on public.company_leads
for insert
to anon, authenticated
with check (true);
