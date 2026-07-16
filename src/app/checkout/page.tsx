import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CheckoutForm } from "@/components/CheckoutForm";
import { CheckoutOrderSummary } from "@/components/checkout/CheckoutOrderSummary";
import type { Address, CartItem } from "@/types";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; items?: string }>;
}) {
  const { error, items: itemsParam } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/checkout");
  }

  const { data: cartItemsData } = await supabase
    .from("cart_items")
    .select("*, products(id, name, slug, price, compare_at_price, product_images(image_url))")
    .eq("user_id", user.id);

  const allCartItems = (cartItemsData as CartItem[] | null) ?? [];

  const selectedIds = itemsParam ? itemsParam.split(",").filter(Boolean) : null;
  const cartItems = selectedIds
    ? allCartItems.filter((item) => selectedIds.includes(item.id))
    : allCartItems;

  if (cartItems.length === 0) {
    redirect("/cart");
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.products.price) * item.quantity,
    0
  );

  const { data: addresses } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", user.id)
    .order("is_default", { ascending: false });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8">
      <h1 className="mb-8 text-2xl font-semibold text-brand-black sm:text-3xl">Checkout</h1>

      {error && <p className="mb-6 text-sm text-red-600">{error}</p>}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CheckoutForm
            addresses={(addresses as Address[] | null) ?? []}
            userEmail={user.email ?? ""}
            cartItemIds={cartItems.map((item) => item.id)}
          />
        </div>

        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <CheckoutOrderSummary items={cartItems} subtotal={subtotal} />
        </div>
      </div>
    </div>
  );
}
