-- =====================================================================
-- Urban Steps — extended store settings
-- Run AFTER admin_panel.sql, in the Supabase SQL editor.
-- Adds columns backing the Settings page's Store/Payment/Shipping/
-- Account sections (logo, payment method toggles, shipping config,
-- notification preferences). Existing rows get sensible defaults.
-- =====================================================================

alter table public.store_settings
  add column if not exists logo_url text,
  add column if not exists cod_enabled boolean not null default true,
  add column if not exists upi_enabled boolean not null default false,
  add column if not exists card_enabled boolean not null default false,
  add column if not exists netbanking_enabled boolean not null default false,
  add column if not exists delivery_charge numeric(10,2) not null default 0,
  add column if not exists free_shipping_threshold numeric(10,2),
  add column if not exists estimated_delivery_time text,
  add column if not exists shipping_zones text,
  add column if not exists notify_new_order boolean not null default true,
  add column if not exists notify_low_stock boolean not null default true;
