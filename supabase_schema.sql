-- LocaFair schema v3 (Supabase SQL Editor mein run karein; idempotent hai)
-- Rule: public data sab padh sakte hain. Write sirf logged-in user apne rows par.

-- Create profiles table with all columns (idempotent)
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  name text,
  role text not null default 'user' check (role in ('user','seller')),
  city text,
  state text,
  neighbourhood text,
  created_at timestamptz default now()
);

-- Create shops table with all columns (idempotent)
create table if not exists shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) on delete cascade,
  biz_name text not null, biz_type text, address text,
  city text not null, state text, neighbourhood text,
  tags text[] default '{}',
  is_blocked boolean default false,
  report_count int default 0,
  created_at timestamptz default now()
);

-- Create price_entries table with all columns (idempotent)
create table if not exists price_entries (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references profiles(id) on delete cascade,
  kind text not null check (kind in ('product','service','transport')),
  name text not null,
  category text, brand text, qty numeric, unit text,
  price numeric not null check (price > 0 and price < 100000),
  currency text not null default 'INR',
  shop text, shop_id text, shop_location text, city text not null, state text, neighbourhood text,
  tags text[] default '{}',
  observed_on date not null,
  notes text,
  transport jsonb,
  status text not null default 'unverified' check (status in ('unverified','verified','held')),
  source text not null default 'community' check (source in ('community','seller','demo')),
  report_count int default 0,
  is_blocked boolean default false,
  re_eval_requested boolean default false,
  created_at timestamptz default now()
);

-- Create expenses table with all columns (idempotent)
create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  amount numeric not null check (amount > 0),
  category text,
  spent_on date not null
);

-- Create coupons table with all columns (idempotent)
create table if not exists coupons (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null,
  owner_id uuid not null references profiles(id) on delete cascade,
  code text not null,
  discount_type text not null default 'pct' check (discount_type in ('pct','flat')),
  discount_value numeric not null check (discount_value > 0),
  min_spend numeric default 0,
  valid_until date,
  description text,
  active boolean default true,
  created_at timestamptz default now()
);

-- Create reviews table with all columns (idempotent)
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null,
  user_id uuid not null references profiles(id) on delete cascade,
  user_name text,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- Create shop_messages table (idempotent)
create table if not exists shop_messages (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null,
  sender_id uuid not null references profiles(id) on delete cascade,
  sender_name text,
  sender_role text default 'user',
  message text not null,
  created_at timestamptz default now()
);

-- Create reports table (idempotent)
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('shop','entry')),
  target_id text not null,
  reporter_id uuid not null references profiles(id) on delete cascade,
  reason text not null,
  created_at timestamptz default now(),
  unique (target_type, target_id, reporter_id)
);

-- Create promotions table (idempotent)
create table if not exists promotions (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null,
  owner_id uuid not null references profiles(id) on delete cascade,
  product_name text not null,
  budget_per_day numeric not null check (budget_per_day > 0),
  days int not null check (days > 0),
  start_date date not null,
  scope text default 'city',
  status text default 'demo_scheduled',
  created_at timestamptz default now()
);

-- Enable RLS on all tables (idempotent - safe to run multiple times)
alter table profiles enable row level security;
alter table shops enable row level security;
alter table price_entries enable row level security;
alter table expenses enable row level security;
alter table coupons enable row level security;
alter table reviews enable row level security;
alter table shop_messages enable row level security;
alter table reports enable row level security;
alter table promotions enable row level security;

-- Policies (drop + create so re-runs stay clean)
-- Profiles
drop policy if exists "profiles public read" on profiles;
drop policy if exists "profiles own write" on profiles;
create policy "profiles public read" on profiles for select using (true);
create policy "profiles own write" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);

-- Shops
drop policy if exists "shops public read" on shops;
drop policy if exists "shops owner insert" on shops;
drop policy if exists "shops owner update" on shops;
drop policy if exists "shops owner delete" on shops;
create policy "shops public read" on shops for select using (is_blocked = false or auth.uid() = owner_id);
create policy "shops owner insert" on shops for insert with check (auth.uid() = owner_id);
create policy "shops owner update" on shops for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "shops owner delete" on shops for delete using (auth.uid() = owner_id);

-- Price entries
drop policy if exists "entries public read" on price_entries;
drop policy if exists "entries insert own" on price_entries;
drop policy if exists "entries update own" on price_entries;
drop policy if exists "entries delete own" on price_entries;
create policy "entries public read" on price_entries for select using (is_blocked = false or auth.uid() = created_by);
create policy "entries insert own" on price_entries for insert with check (auth.uid() = created_by and status = 'unverified');
create policy "entries update own" on price_entries for update using (auth.uid() = created_by) with check (auth.uid() = created_by and status = 'unverified');
create policy "entries delete own" on price_entries for delete using (auth.uid() = created_by);

-- Expenses
drop policy if exists "expenses own all" on expenses;
create policy "expenses own all" on expenses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Coupons
drop policy if exists "coupons public read" on coupons;
drop policy if exists "coupons owner write" on coupons;
create policy "coupons public read" on coupons for select using (true);
create policy "coupons owner write" on coupons for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Reviews
drop policy if exists "reviews public read" on reviews;
drop policy if exists "reviews own write" on reviews;
create policy "reviews public read" on reviews for select using (true);
create policy "reviews own write" on reviews for insert with check (auth.uid() = user_id);

-- Shop messages
drop policy if exists "messages read all" on shop_messages;
drop policy if exists "messages own insert" on shop_messages;
create policy "messages read all" on shop_messages for select using (true);
create policy "messages own insert" on shop_messages for insert with check (auth.uid() = sender_id);

-- Reports
drop policy if exists "reports own insert" on reports;
drop policy if exists "reports own read" on reports;
create policy "reports own read" on reports for select using (auth.uid() = reporter_id);
create policy "reports own insert" on reports for insert with check (auth.uid() = reporter_id);

-- Promotions
drop policy if exists "promotions public read" on promotions;
drop policy if exists "promotions owner write" on promotions;
create policy "promotions public read" on promotions for select using (true);
create policy "promotions owner write" on promotions for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Profile auto-create on signup
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, name, role) values (new.id, coalesce(new.raw_user_meta_data->>'name',''), coalesce(new.raw_user_meta_data->>'role','user'))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();