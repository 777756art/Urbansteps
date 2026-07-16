"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function updateAdminProfile(formData: FormData) {
  const { supabase, user } = await requireAdmin();

  const full_name = formData.get("full_name") as string;
  const phone = (formData.get("phone") as string) || null;

  const { error } = await supabase
    .from("profiles")
    .update({ full_name, phone })
    .eq("id", user.id);

  if (error) {
    redirect(`/admin/profile/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/profile");
  redirect("/admin/profile");
}
