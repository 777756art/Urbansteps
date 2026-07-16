-- =====================================================================
-- Urban Steps — Supabase schema
-- Run this whole file once in Supabase: Project > SQL Editor > New query
-- =====================================================================

-- ---------- helper: auto-update "updated_at" ----------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- =====================================================================
-- 1. profiles  (extends Supabase auth.users)
-- =====================================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger trg_on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- =====================================================================
-- 2. categories  (Leather Shoes / Normal Shoes)
-- =====================================================================
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

insert into public.categories (name, slug) values
  ('Leather Shoes', 'leather-shoes'),
  ('Normal Shoes', 'normal-shoes'),
  ('Sandals', 'sandals');

-- =====================================================================
-- 3. products
-- =====================================================================
create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  price numeric(10,2) not null check (price >= 0),
  compare_at_price numeric(10,2),
  sku text unique,
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_products_category on public.products(category_id);

create trigger trg_products_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- =====================================================================
-- 4. product_images
--    image_url can be a local path like "/images/leather-shoes/1.jpg"
--    or a Supabase Storage public URL
-- =====================================================================
create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index idx_product_images_product on public.product_images(product_id);

-- =====================================================================
-- 5. product_sizes  (per-size stock, e.g. UK 6, 7, 8, 9, 10)
-- =====================================================================
create table public.product_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  unique (product_id, size)
);

create index idx_product_sizes_product on public.product_sizes(product_id);

-- =====================================================================
-- 6. addresses
-- =====================================================================
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  full_name text not null,
  phone text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'India',
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_addresses_user on public.addresses(user_id);

-- =====================================================================
-- 7. cart_items  (one row per product+size in a user's cart)
-- =====================================================================
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  size text,
  quantity int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id, size)
);

create index idx_cart_items_user on public.cart_items(user_id);

-- =====================================================================
-- 8. orders
-- =====================================================================
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  order_number text not null unique default ('US-' || to_char(now(), 'YYYYMMDD') || '-' || substr(gen_random_uuid()::text, 1, 8)),
  status text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  payment_method text not null default 'cod',
  total_amount numeric(10,2) not null check (total_amount >= 0),
  shipping_address jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_orders_user on public.orders(user_id);

create trigger trg_orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

-- =====================================================================
-- 9. order_items  (snapshot of product info at time of purchase)
-- =====================================================================
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  size text,
  unit_price numeric(10,2) not null,
  quantity int not null check (quantity > 0)
);

create index idx_order_items_order on public.order_items(order_id);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_sizes enable row level security;
alter table public.addresses enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- helper to check admin status
create or replace function public.is_admin()
returns boolean as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$ language sql stable security definer;

-- profiles: user can see/update their own row; admin can see all
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- categories: public read, admin write
create policy "categories_public_read" on public.categories
  for select using (true);
create policy "categories_admin_write" on public.categories
  for insert with check (public.is_admin());
create policy "categories_admin_update" on public.categories
  for update using (public.is_admin());
create policy "categories_admin_delete" on public.categories
  for delete using (public.is_admin());

-- products: public read (active only), admin full access
create policy "products_public_read" on public.products
  for select using (is_active = true or public.is_admin());
create policy "products_admin_write" on public.products
  for insert with check (public.is_admin());
create policy "products_admin_update" on public.products
  for update using (public.is_admin());
create policy "products_admin_delete" on public.products
  for delete using (public.is_admin());

-- product_images: public read, admin write
create policy "product_images_public_read" on public.product_images
  for select using (true);
create policy "product_images_admin_write" on public.product_images
  for insert with check (public.is_admin());
create policy "product_images_admin_update" on public.product_images
  for update using (public.is_admin());
create policy "product_images_admin_delete" on public.product_images
  for delete using (public.is_admin());

-- product_sizes: public read, admin write
create policy "product_sizes_public_read" on public.product_sizes
  for select using (true);
create policy "product_sizes_admin_write" on public.product_sizes
  for insert with check (public.is_admin());
create policy "product_sizes_admin_update" on public.product_sizes
  for update using (public.is_admin());
create policy "product_sizes_admin_delete" on public.product_sizes
  for delete using (public.is_admin());

-- addresses: user manages only their own
create policy "addresses_owner_all" on public.addresses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- cart_items: user manages only their own
create policy "cart_items_owner_all" on public.cart_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- orders: user sees/creates only their own; admin sees/updates all
create policy "orders_owner_select" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());
create policy "orders_owner_insert" on public.orders
  for insert with check (auth.uid() = user_id);
create policy "orders_admin_update" on public.orders
  for update using (public.is_admin());

-- order_items: visible if the parent order is visible
create policy "order_items_select" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())
    )
  );
create policy "order_items_insert" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

-- =====================================================================
-- To make yourself an admin after signing up once through the app:
--   update public.profiles set is_admin = true where id = '<your-auth-user-uuid>';
-- (find your uuid in Authentication > Users in the Supabase dashboard)
-- =====================================================================
