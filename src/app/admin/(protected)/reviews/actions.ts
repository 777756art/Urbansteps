"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function approveReview(reviewId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("reviews")
    .update({ status: "approved" })
    .eq("id", reviewId);

  if (error) return { error: error.message };

  revalidatePath("/admin/reviews");
  return { error: null };
}

export async function deleteReview(reviewId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase.from("reviews").delete().eq("id", reviewId);

  if (error) return { error: error.message };

  revalidatePath("/admin/reviews");
  return { error: null };
}
