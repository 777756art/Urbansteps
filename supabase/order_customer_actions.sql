-- =====================================================================
-- Urban Steps — customer order cancellation
-- Run AFTER schema.sql. Previously only admins could update an order's
-- status. This adds a narrow policy letting a customer cancel their own
-- order, but only while it's still "pending" and only into "cancelled" —
-- they can't set any other status or touch someone else's order.
-- =====================================================================

create policy "orders_owner_cancel" on public.orders
  for update
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status = 'cancelled');
