"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function updateStoreSettings(formData: FormData) {
  const { supabase } = await requireAdmin();

  const storeName = formData.get("store_name") as string;
  const storeEmail = (formData.get("store_email") as string) || null;
  const phoneNumber = (formData.get("phone_number") as string) || null;
  const storeAddress = (formData.get("store_address") as string) || null;

  const { error } = await supabase
    .from("store_settings")
    .update({
      store_name: storeName,
      store_email: storeEmail,
      phone_number: phoneNumber,
      store_address: storeAddress,
    })
    .eq("id", 1);

  if (error) return { error: error.message };

  revalidatePath("/admin/settings");
  return { error: null };
}
