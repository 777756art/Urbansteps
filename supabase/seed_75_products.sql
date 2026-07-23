-- =====================================================================
-- Urban Steps — bulk demo seed: 75 additional products
-- Run AFTER schema.sql + seed.sql, in the Supabase SQL editor.
-- Adds 25 products per category (Leather Shoes / Normal Shoes / Sandals),
-- cycling through each category's existing 3 photos, so the admin panel
-- and shop pages have realistic catalog volume to test (pagination,
-- filters, bulk actions, etc).
-- =====================================================================

with gen as (
  select c.id as category_id, c.slug as category_slug, n as idx
  from public.categories c
  cross join generate_series(1, 25) as n
),
new_products as (
  insert into public.products (category_id, name, slug, description, price, compare_at_price, stock_quantity)
  select
    category_id,
    initcap(replace(category_slug, '-', ' ')) || ' No. ' || lpad(idx::text, 2, '0'),
    category_slug || '-demo-' || lpad(idx::text, 2, '0'),
    'Everyday ' || replace(category_slug, '-', ' ') || ' — style ' || idx || '.',
    (999 + (idx * 173) % 3500)::numeric(10,2),
    case when idx % 3 = 0 then (999 + (idx * 173) % 3500 + 600)::numeric(10,2) else null end,
    15 + (idx % 6) * 5
  from gen
  returning id, category_id, slug
)
insert into public.product_images (product_id, image_url, alt_text, sort_order)
select
  np.id,
  '/images/' || c.slug || '/' || (((right(np.slug, 2)::int - 1) % 3) + 1) || '.jpg',
  np.slug,
  0
from new_products np
join public.categories c on c.id = np.category_id;

insert into public.product_sizes (product_id, size, stock_quantity)
select p.id, s.size, 10
from public.products p
cross join (values ('UK 6'), ('UK 7'), ('UK 8'), ('UK 9'), ('UK 10')) as s(size)
where p.slug like '%-demo-%';
