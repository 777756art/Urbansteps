-- =====================================================================
-- Urban Steps — capture phone number at signup
-- Run AFTER admin_panel.sql. The signup form now collects a mobile
-- number; this updates the new-user trigger to store it on the profile
-- alongside full_name and email (already handled by admin_panel.sql).
-- =====================================================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.raw_user_meta_data->>'phone'
  );
  return new;
end;
$$ language plpgsql security definer;
