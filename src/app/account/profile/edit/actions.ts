"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/account/profile/edit");
  }

  const full_name = formData.get("full_name") as string;
  const phone = (formData.get("phone") as string) || null;

  const { error } = await supabase
    .from("profiles")
    .update({ full_name, phone })
    .eq("id", user.id);

  if (error) {
    redirect(`/account/profile/edit?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/account");
  redirect("/account");
}
