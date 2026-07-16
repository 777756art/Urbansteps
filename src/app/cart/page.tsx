import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CartWithSelection } from "@/components/cart/CartWithSelection";
import { BestSellers } from "@/components/home/BestSellers";
import type { CartItem, Product } from "@/types";

export default async function CartPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/cart");
  }

  const { data: cartItems } = await supabase
    .from("cart_items")
    .select("*, products(id, name, slug, price, compare_at_price, product_images(image_url))")
    .eq("user_id", user.id);

  const items = (cartItems as CartItem[] | null) ?? [];

  const { data: bestSellersData } = await supabase
    .from("products")
    .select("*, product_images(*), product_sizes(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(8);
  const bestSellers = (bestSellersData as Product[] | null) ?? [];

  return (
    <div>
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-brand-black sm:text-3xl">Your Cart</h1>
          <Link
            href="/shop"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-brand-blue"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <p className="text-neutral-600">
            Your cart is empty.{" "}
            <Link href="/shop" className="text-brand-blue underline">
              Continue shopping
            </Link>
            .
          </p>
        ) : (
          <CartWithSelection items={items} />
        )}
      </div>

      {bestSellers.length > 0 && <BestSellers products={bestSellers} isLoggedIn={!!user} />}
    </div>
  );
}
