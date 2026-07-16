import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { StoreSettings } from "@/types";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("store_settings")
    .select("*")
    .eq("id", 1)
    .single();

  const fallback: StoreSettings = {
    id: 1,
    store_name: "Urban Steps",
    store_email: null,
    phone_number: null,
    store_address: null,
    updated_at: new Date().toISOString(),
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Settings</h1>
      <SettingsForm settings={(settings as StoreSettings | null) ?? fallback} />
    </div>
  );
}
