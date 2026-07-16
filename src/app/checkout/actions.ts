"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function placeOrder(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/checkout");
  }

  const addressId = formData.get("addressId") as string;

  let shippingAddress: Record<string, unknown>;

  if (addressId === "new") {
    const full_name = formData.get("full_name") as string;
    const phone = formData.get("phone") as string;
    const address_line1 = formData.get("address_line1") as string;
    const address_line2 = (formData.get("address_line2") as string) || null;
    const city = formData.get("city") as string;
    const state = formData.get("state") as string;
    const postal_code = formData.get("postal_code") as string;

    const { data: newAddress, error } = await supabase
      .from("addresses")
      .insert({
        user_id: user.id,
        full_name,
        phone,
        address_line1,
        address_line2,
        city,
        state,
        postal_code,
      })
      .select()
      .single();

    if (error || !newAddress) {
      redirect(`/checkout?error=${encodeURIComponent(error?.message ?? "Could not save address")}`);
    }

    shippingAddress = newAddress;
  } else {
    const { data: existingAddress, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("id", addressId)
      .eq("user_id", user.id)
      .single();

    if (error || !existingAddress) {
      redirect(`/checkout?error=${encodeURIComponent("Address not found")}`);
    }

    shippingAddress = existingAddress;
  }

  const cartItemIdsRaw = (formData.get("cart_item_ids") as string) || "";
  const cartItemIds = cartItemIdsRaw.split(",").filter(Boolean);

  const { data: order, error: orderError } = await supabase.rpc("place_order", {
    p_shipping_address: shippingAddress,
    p_cart_item_ids: cartItemIds.length > 0 ? cartItemIds : null,
  });

  if (orderError || !order) {
    redirect(`/checkout?error=${encodeURIComponent(orderError?.message ?? "Could not place order")}`);
  }

  redirect(`/order/${order.order_number}`);
}
