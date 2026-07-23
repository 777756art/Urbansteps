import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { PageHeader } from "@/components/ui/PageHeader";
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
    logo_url: null,
    cod_enabled: true,
    upi_enabled: false,
    card_enabled: false,
    netbanking_enabled: false,
    delivery_charge: 0,
    free_shipping_threshold: null,
    estimated_delivery_time: null,
    shipping_zones: null,
    notify_new_order: true,
    notify_low_stock: true,
    updated_at: new Date().toISOString(),
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Settings" subtitle="Manage your store's public details, payment methods, shipping, and account." />
      <SettingsForm settings={(settings as StoreSettings | null) ?? fallback} />
    </div>
  );
}
