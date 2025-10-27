-- Enums
create type if not exists public.product_condition as enum ('nuevo', 'usado', 'reacondicionado');
create type if not exists public.product_status as enum ('disponible', 'reservado', 'vendido', 'oculto');

-- Admin map
create table if not exists public.admin_users (
  user_id uuid primary key,
  email text unique
);

-- Catalog
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'COP',
  category_id uuid not null references public.categories(id) on delete cascade,
  condition public.product_condition not null default 'usado',
  status public.product_status not null default 'disponible',
  featured boolean not null default false,
  stock integer not null default 1 check (stock >= 0),
  attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  file_path text not null,
  alt text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  name text,
  phone text,
  message text,
  created_at timestamptz not null default now()
);

-- Orders (simple, items embebidos)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  email text,
  amount_total integer not null default 0,
  currency text not null default 'cop',
  payment_intent text,
  status text not null default 'paid',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_categories_sort on public.categories(sort_order);
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_status on public.products(status);
create index if not exists idx_products_featured on public.products(featured);
create index if not exists idx_product_images_product on public.product_images(product_id);
create index if not exists idx_product_images_sort on public.product_images(product_id, sort_order);
create index if not exists idx_orders_created on public.orders(created_at);

-- RLS
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.inquiries enable row level security;
alter table public.admin_users enable row level security;
alter table public.orders enable row level security;

-- Policies
create policy if not exists "Public read categories" on public.categories for select using (true);
create policy if not exists "Public read products" on public.products for select using (status != 'oculto');
create policy if not exists "Public read images" on public.product_images for select using (true);

create policy if not exists "SRW admin_users" on public.admin_users for all to service_role using (true) with check (true);
create policy if not exists "Admins write categories" on public.categories for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
create policy if not exists "Admins write products" on public.products for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
create policy if not exists "Admins write images" on public.product_images for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy if not exists "Anon can insert inquiries" on public.inquiries for insert to anon with check (true);
create policy if not exists "Service read inquiries" on public.inquiries for select to service_role using (true);

-- Orders: lectura para admins, escritura service_role (webhook)
create policy if not exists "Admins read orders" on public.orders for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
create policy if not exists "SRW orders" on public.orders for all to service_role using (true) with check (true);
