-- =====================================================================
-- Urban Steps — selective checkout
-- Run AFTER functions.sql. Lets the Cart page's product-selection
-- feature actually control what gets ordered: place_order now takes an
-- optional list of cart_item ids. When omitted (or null), behavior is
-- unchanged — every cart item for the user is ordered, same as before.
-- When provided, only those cart items are priced, ordered, and cleared;
-- unselected items stay in the cart.
-- =====================================================================

create or replace function public.place_order(
  p_shipping_address jsonb,
  p_cart_item_ids uuid[] default null
)
returns public.orders
language plpgsql
security invoker
as $$
declare
  v_order public.orders;
  v_total numeric(10,2);
begin
  select coalesce(sum(p.price * c.quantity), 0) into v_total
  from public.cart_items c
  join public.products p on p.id = c.product_id
  where c.user_id = auth.uid()
    and (p_cart_item_ids is null or c.id = any(p_cart_item_ids));

  if v_total = 0 then
    raise exception 'Cart is empty';
  end if;

  insert into public.orders (user_id, total_amount, shipping_address, payment_method, status)
  values (auth.uid(), v_total, p_shipping_address, 'cod', 'pending')
  returning * into v_order;

  insert into public.order_items (order_id, product_id, product_name, size, unit_price, quantity)
  select v_order.id, p.id, p.name, c.size, p.price, c.quantity
  from public.cart_items c
  join public.products p on p.id = c.product_id
  where c.user_id = auth.uid()
    and (p_cart_item_ids is null or c.id = any(p_cart_item_ids));

  delete from public.cart_items
  where user_id = auth.uid()
    and (p_cart_item_ids is null or id = any(p_cart_item_ids));

  return v_order;
end;
$$;
