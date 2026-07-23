"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function updateStoreSettings(formData: FormData) {
  const { supabase } = await requireAdmin();

  const storeName = formData.get("store_name") as string;
  const storeEmail = (formData.get("store_email") as string) || null;
  const phoneNumber = (formData.get("phone_number") as string) || null;
  const storeAddress = (formData.get("store_address") as string) || null;
  const logoUrl = (formData.get("logo_url") as string) || null;
  const deliveryCharge = Number(formData.get("delivery_charge") ?? 0) || 0;
  const freeShippingThresholdRaw = formData.get("free_shipping_threshold") as string;
  const freeShippingThreshold = freeShippingThresholdRaw ? Number(freeShippingThresholdRaw) : null;
  const estimatedDeliveryTime = (formData.get("estimated_delivery_time") as string) || null;
  const shippingZones = (formData.get("shipping_zones") as string) || null;

  const { error } = await supabase
    .from("store_settings")
    .update({
      store_name: storeName,
      store_email: storeEmail,
      phone_number: phoneNumber,
      store_address: storeAddress,
      logo_url: logoUrl,
      cod_enabled: formData.get("cod_enabled") === "on",
      upi_enabled: formData.get("upi_enabled") === "on",
      card_enabled: formData.get("card_enabled") === "on",
      netbanking_enabled: formData.get("netbanking_enabled") === "on",
      delivery_charge: deliveryCharge,
      free_shipping_threshold: freeShippingThreshold,
      estimated_delivery_time: estimatedDeliveryTime,
      shipping_zones: shippingZones,
      notify_new_order: formData.get("notify_new_order") === "on",
      notify_low_stock: formData.get("notify_low_stock") === "on",
    })
    .eq("id", 1);

  if (error) return { error: error.message };

  revalidatePath("/admin/settings");
  return { error: null };
}
