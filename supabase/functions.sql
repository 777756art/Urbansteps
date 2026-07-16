-- =====================================================================
-- Urban Steps — order placement function
-- Run AFTER schema.sql. Adds an atomic RPC for placing an order from
-- the current user's cart: recomputes the total server-side from
-- products.price, snapshots line items into order_items, and clears
-- the cart — all in one transaction, running as the calling user
-- (security invoker) so it stays bound by the existing RLS policies.
-- =====================================================================

create or replace function public.place_order(p_shipping_address jsonb)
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
  where c.user_id = auth.uid();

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
  where c.user_id = auth.uid();

  delete from public.cart_items where user_id = auth.uid();

  return v_order;
end;
$$;
