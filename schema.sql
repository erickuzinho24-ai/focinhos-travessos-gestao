-- Execute no SQL Editor do projeto Supabase.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'staff' check (role in ('admin','staff','tutor')),
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.pets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  name text not null,
  species_breed text,
  tutor_name text not null,
  tutor_phone text,
  birth_date date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  pet_id uuid references public.pets(id) on delete set null,
  pet_name text not null,
  service_type text not null,
  start_at timestamptz not null,
  end_at timestamptz,
  status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled','rejected')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.stays (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  pet_id uuid references public.pets(id) on delete set null,
  pet_name text not null,
  service_type text not null check (service_type in ('hotel','daycare')),
  check_in date not null,
  check_out date not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled','completed')),
  notes text,
  created_at timestamptz not null default now(),
  check (check_out >= check_in)
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  pet_id uuid references public.pets(id) on delete set null,
  pet_name text not null,
  package_type text not null check (package_type in ('walk','training','rehabilitation')),
  package_name text not null,
  total_credits integer not null default 1 check (total_credits > 0),
  used_credits integer not null default 0 check (used_credits >= 0),
  price numeric(10,2) not null default 0,
  expires_at date,
  created_at timestamptz not null default now(),
  check (used_credits <= total_credits)
);

create table if not exists public.package_uses (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  used_at timestamptz not null default now(),
  service_note text
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  amount numeric(10,2) not null,
  method text not null check (method in ('pix','cash','card','transfer','other')),
  status text not null default 'pending' check (status in ('pending','paid','refunded')),
  description text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

-- RLS habilitado. Políticas iniciais deliberadamente restritas:
alter table public.profiles enable row level security;
alter table public.pets enable row level security;
alter table public.appointments enable row level security;
alter table public.stays enable row level security;
alter table public.packages enable row level security;
alter table public.package_uses enable row level security;
alter table public.payments enable row level security;

-- Cada usuário só pode ler seu próprio perfil.
create policy "profile self read" on public.profiles for select using (auth.uid() = id);
-- Usuários autenticados podem inserir dados operacionais no ambiente inicial.
-- Antes de abrir o sistema aos clientes, substituir estas políticas por políticas
-- por papel (admin/staff/tutor) e vincular cada tutor apenas aos seus animais.
create policy "authenticated pets read" on public.pets for select to authenticated using (true);
create policy "authenticated pets insert" on public.pets for insert to authenticated with check (true);
create policy "authenticated pets update" on public.pets for update to authenticated using (true) with check (true);
create policy "authenticated appointments read" on public.appointments for select to authenticated using (true);
create policy "authenticated appointments insert" on public.appointments for insert to authenticated with check (true);
create policy "authenticated appointments update" on public.appointments for update to authenticated using (true) with check (true);
create policy "authenticated stays read" on public.stays for select to authenticated using (true);
create policy "authenticated stays insert" on public.stays for insert to authenticated with check (true);
create policy "authenticated stays update" on public.stays for update to authenticated using (true) with check (true);
create policy "authenticated packages read" on public.packages for select to authenticated using (true);
create policy "authenticated packages insert" on public.packages for insert to authenticated with check (true);
create policy "authenticated package uses read" on public.package_uses for select to authenticated using (true);
create policy "authenticated package uses insert" on public.package_uses for insert to authenticated with check (true);
create policy "authenticated payments read" on public.payments for select to authenticated using (true);
create policy "authenticated payments insert" on public.payments for insert to authenticated with check (true);
