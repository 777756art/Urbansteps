"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { slugify, parseSizes } from "@/lib/admin/catalogUtils";

export async function createProduct(formData: FormData) {
  const { supabase } = await requireAdmin();

  const name = formData.get("name") as string;
  const categoryId = formData.get("category_id") as string;
  const description = (formData.get("description") as string) || null;
  const price = Number(formData.get("price"));
  const compareAtPrice = formData.get("compare_at_price")
    ? Number(formData.get("compare_at_price"))
    : null;
  const sku = (formData.get("sku") as string) || null;
  const stockQuantity = Number(formData.get("stock_quantity")) || 0;
  const imageUrl = (formData.get("image_url") as string) || null;
  const sizesInput = (formData.get("sizes") as string) || "";

  const { data: product, error } = await supabase
    .from("products")
    .insert({
      name,
      slug: slugify(name),
      category_id: categoryId,
      description,
      price,
      compare_at_price: compareAtPrice,
      sku,
      stock_quantity: stockQuantity,
    })
    .select()
    .single();

  if (error || !product) {
    redirect(`/admin/products/new?error=${encodeURIComponent(error?.message ?? "Could not create product")}`);
  }

  if (imageUrl) {
    await supabase
      .from("product_images")
      .insert({ product_id: product.id, image_url: imageUrl, sort_order: 0 });
  }

  const sizes = parseSizes(sizesInput);
  if (sizes.length > 0) {
    await supabase
      .from("product_sizes")
      .insert(sizes.map((s) => ({ ...s, product_id: product.id })));
  }

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(productId: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const name = formData.get("name") as string;
  const categoryId = formData.get("category_id") as string;
  const description = (formData.get("description") as string) || null;
  const price = Number(formData.get("price"));
  const compareAtPrice = formData.get("compare_at_price")
    ? Number(formData.get("compare_at_price"))
    : null;
  const sku = (formData.get("sku") as string) || null;
  const stockQuantity = Number(formData.get("stock_quantity")) || 0;
  const isActive = formData.get("is_active") === "on";

  const { error } = await supabase
    .from("products")
    .update({
      name,
      category_id: categoryId,
      description,
      price,
      compare_at_price: compareAtPrice,
      sku,
      stock_quantity: stockQuantity,
      is_active: isActive,
    })
    .eq("id", productId);

  if (error) return { error: error.message };

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}/edit`);
  return { error: null };
}

export async function deleteProduct(productId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase.from("products").delete().eq("id", productId);

  if (error) return { error: error.message };

  revalidatePath("/admin/products");
  return { error: null };
}

export async function addProductImage(productId: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const imageUrl = formData.get("image_url") as string;
  const altText = (formData.get("alt_text") as string) || null;

  const { error } = await supabase
    .from("product_images")
    .insert({ product_id: productId, image_url: imageUrl, alt_text: altText });

  if (error) return { error: error.message };

  revalidatePath(`/admin/products/${productId}/edit`);
  return { error: null };
}

export async function deleteProductImage(imageId: string, productId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("product_images")
    .delete()
    .eq("id", imageId);

  if (error) return { error: error.message };

  revalidatePath(`/admin/products/${productId}/edit`);
  return { error: null };
}

export async function addProductSize(productId: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const size = formData.get("size") as string;
  const stockQuantity = Number(formData.get("stock_quantity")) || 0;

  const { error } = await supabase
    .from("product_sizes")
    .insert({ product_id: productId, size, stock_quantity: stockQuantity });

  if (error) return { error: error.message };

  revalidatePath(`/admin/products/${productId}/edit`);
  return { error: null };
}

export async function deleteProductSize(sizeId: string, productId: string) {
  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("product_sizes")
    .delete()
    .eq("id", sizeId);

  if (error) return { error: error.message };

  revalidatePath(`/admin/products/${productId}/edit`);
  return { error: null };
}
