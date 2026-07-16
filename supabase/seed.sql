-- =====================================================================
-- Urban Steps — initial catalog seed
-- Run AFTER schema.sql (and functions.sql) in the Supabase SQL editor.
-- Categories are already seeded by schema.sql; this adds the initial
-- products, images, and sizes for the three categories.
-- =====================================================================

with new_products as (
  insert into public.products (category_id, name, slug, description, price, compare_at_price, stock_quantity)
  select c.id, p.name, p.slug, p.description, p.price, p.compare_at_price, p.stock_quantity
  from (values
    ('leather-shoes', 'Classic Leather Oxford', 'classic-leather-oxford',
      'Hand-finished leather Oxford shoe for everyday formal wear.', 3499.00, 4299.00, 30),
    ('leather-shoes', 'Leather Chelsea Boot', 'leather-chelsea-boot',
      'Slip-on leather Chelsea boot with an elastic side panel.', 3999.00, null, 30),
    ('leather-shoes', 'Leather Derby Shoe', 'leather-derby-shoe',
      'Versatile leather Derby shoe, smart-casual all-rounder.', 3299.00, null, 30),
    ('normal-shoes', 'Everyday Sneaker', 'everyday-sneaker',
      'Lightweight everyday sneaker built for all-day comfort.', 1999.00, null, 40),
    ('normal-shoes', 'Canvas Slip-On', 'canvas-slip-on',
      'Casual canvas slip-on, easy to wear and easy to match.', 1499.00, null, 40),
    ('normal-shoes', 'Running Shoe', 'running-shoe',
      'Cushioned running shoe for daily training.', 2499.00, null, 40),
    ('sandals', 'Buckle Slide Sandal', 'buckle-slide-sandal',
      'Adjustable double-buckle slide sandal with a cushioned footbed.', 1299.00, null, 30),
    ('sandals', 'Trail Sandal', 'trail-sandal',
      'Rugged leather trail sandal with a grippy outsole for all-day wear.', 1799.00, null, 30)
  ) as p(category_slug, name, slug, description, price, compare_at_price, stock_quantity)
  join public.categories c on c.slug = p.category_slug
  returning id, slug
)
insert into public.product_images (product_id, image_url, alt_text, sort_order)
select
  np.id,
  case
    when np.slug = 'classic-leather-oxford' then '/images/leather-shoes/1.jpg'
    when np.slug = 'leather-chelsea-boot'  then '/images/leather-shoes/2.jpg'
    when np.slug = 'leather-derby-shoe'    then '/images/leather-shoes/3.jpg'
    when np.slug = 'everyday-sneaker'      then '/images/normal-shoes/1.jpg'
    when np.slug = 'canvas-slip-on'        then '/images/normal-shoes/2.jpg'
    when np.slug = 'running-shoe'          then '/images/normal-shoes/3.jpg'
    when np.slug = 'buckle-slide-sandal'   then '/images/sandals/1.jpg'
    when np.slug = 'trail-sandal'          then '/images/sandals/3.jpg'
  end,
  np.slug,
  0
from new_products np;

insert into public.product_images (product_id, image_url, alt_text, sort_order)
select p.id, '/images/sandals/2.jpg', 'Buckle Slide Sandal, olive colorway', 1
from public.products p
where p.slug = 'buckle-slide-sandal';

insert into public.product_sizes (product_id, size, stock_quantity)
select p.id, s.size, 10
from public.products p
cross join (values ('UK 6'), ('UK 7'), ('UK 8'), ('UK 9'), ('UK 10')) as s(size)
where p.slug in (
  'classic-leather-oxford', 'leather-chelsea-boot', 'leather-derby-shoe',
  'everyday-sneaker', 'canvas-slip-on', 'running-shoe',
  'buckle-slide-sandal', 'trail-sandal'
);
