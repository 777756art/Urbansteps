-- =====================================================================
-- Urban Steps — admin panel additions
-- Run AFTER schema.sql. Adds:
--   1) profiles.email (denormalized from auth.users so the admin app
--      can list customer emails without a service-role key)
--   2) categories.image_url (category thumbnail for the admin table)
--   3) store_settings (singleton row backing the admin Settings page)
-- =====================================================================

-- ---------- 1. profiles.email ----------
alter table public.profiles add column email text;

-- backfill existing rows (this runs as the SQL editor's elevated role,
-- so it can read auth.users directly — no service-role key needed)
update public.profiles p
set email = u.email
from auth.users u
where p.id = u.id and p.email is null;

-- keep new signups populated going forward
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email);
  return new;
end;
$$ language plpgsql security definer;

-- ---------- 2. categories.image_url ----------
alter table public.categories add column image_url text;

-- ---------- 3. store_settings ----------
create table public.store_settings (
  id int primary key default 1 check (id = 1),
  store_name text not null default 'Urban Steps',
  store_email text,
  phone_number text,
  store_address text,
  updated_at timestamptz not null default now()
);

insert into public.store_settings (id) values (1);

alter table public.store_settings enable row level security;

create policy "store_settings_admin_read" on public.store_settings
  for select using (public.is_admin());
create policy "store_settings_admin_update" on public.store_settings
  for update using (public.is_admin());
