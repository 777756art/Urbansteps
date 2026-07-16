"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function cancelOrder(orderId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("orders")
    .update({ status: "cancelled" })
    .eq("id", orderId)
    .eq("user_id", user.id)
    .eq("status", "pending");

  if (error) return { error: error.message };

  revalidatePath("/account/orders");
  return { error: null };
}

export async function reorderItems(orderId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("product_id, size, quantity")
    .eq("order_id", orderId);

  if (itemsError) return { error: itemsError.message };

  const validItems = (items ?? []).filter(
    (item): item is typeof item & { product_id: string } => item.product_id != null
  );

  for (const item of validItems) {
    let existingQuery = supabase
      .from("cart_items")
      .select("id, quantity")
      .eq("user_id", user.id)
      .eq("product_id", item.product_id);

    existingQuery = item.size
      ? existingQuery.eq("size", item.size)
      : existingQuery.is("size", null);

    const { data: existing } = await existingQuery.maybeSingle();

    if (existing) {
      await supabase
        .from("cart_items")
        .update({ quantity: existing.quantity + item.quantity })
        .eq("id", existing.id);
    } else {
      await supabase.from("cart_items").insert({
        user_id: user.id,
        product_id: item.product_id,
        size: item.size,
        quantity: item.quantity,
      });
    }
  }

  revalidatePath("/cart");
  return { error: null, count: validItems.length };
}
