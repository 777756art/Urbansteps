"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { slugify } from "@/lib/admin/catalogUtils";

export async function createCategory(formData: FormData) {
  const { supabase } = await requireAdmin();

  const name = formData.get("name") as string;
  const imageUrl = (formData.get("image_url") as string) || null;
  const { error } = await supabase
    .from("categories")
    .insert({ name, slug: slugify(name), image_url: imageUrl });

  if (error) {
    redirect(`/admin/categories?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/categories");
}

export async function updateCategory(categoryId: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const name = formData.get("name") as string;
  const imageUrl = (formData.get("image_url") as string) || null;

  const { error } = await supabase
    .from("categories")
    .update({ name, image_url: imageUrl })
    .eq("id", categoryId);

  if (error) return { error: error.message };

  revalidatePath("/admin/categories");
  return { error: null };
}

export async function deleteCategory(categoryId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId);

  if (error) return { error: error.message };

  revalidatePath("/admin/categories");
  return { error: null };
}
