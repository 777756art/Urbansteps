-- =====================================================================
-- Urban Steps — product reviews
-- Run AFTER schema.sql. Adds a reviews table plus a few sample rows so
-- the admin Reviews page has data to show immediately.
-- =====================================================================

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  rating int not null check (rating between 1 and 5),
  review_text text not null,
  status text not null default 'pending' check (status in ('pending', 'approved')),
  created_at timestamptz not null default now()
);

create index idx_reviews_product on public.reviews(product_id);

alter table public.reviews enable row level security;

-- public can read approved reviews; admin can read all
create policy "reviews_public_read" on public.reviews
  for select using (status = 'approved' or public.is_admin());

-- a signed-in customer can submit a review for themselves
create policy "reviews_owner_insert" on public.reviews
  for insert with check (auth.uid() = user_id);

-- only admin can approve/delete
create policy "reviews_admin_update" on public.reviews
  for update using (public.is_admin());
create policy "reviews_admin_delete" on public.reviews
  for delete using (public.is_admin());

-- sample reviews so the admin panel isn't empty on first load
insert into public.reviews (product_id, customer_name, rating, review_text, status)
select p.id, r.customer_name, r.rating, r.review_text, r.status
from public.products p
join (values
  ('classic-leather-oxford', 'Priya Sharma', 5, 'Excellent build quality, fits true to size and looks even better in person.', 'approved'),
  ('leather-chelsea-boot', 'Arjun Mehta', 4, 'Very comfortable for daily wear, but the leather took a couple of days to break in.', 'approved'),
  ('everyday-sneaker', 'Sanjana Rao', 5, 'Lightweight and breathable, perfect for long walks.', 'pending'),
  ('running-shoe', 'Kabir Singh', 3, 'Good cushioning but runs a bit narrow for wide feet.', 'pending'),
  ('buckle-slide-sandal', 'Meera Iyer', 5, 'Super comfortable, wore them all through summer.', 'approved')
) as r(slug, customer_name, rating, review_text, status)
on r.slug = p.slug;
