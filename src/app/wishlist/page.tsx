"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { useWishlist } from "@/lib/wishlist/WishlistContext";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (isSupabaseConfigured) {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!cancelled) setIsLoggedIn(!!user);
      }

      if (ids.length === 0) {
        if (!cancelled) {
          setProducts([]);
          setLoading(false);
        }
        return;
      }

      if (isSupabaseConfigured) {
        const supabase = createClient();
        const { data } = await supabase
          .from("products")
          .select("*, product_images(*), product_sizes(*)")
          .in("id", ids);
        if (!cancelled) setProducts((data as Product[] | null) ?? []);
      } else {
        if (!cancelled) {
          setProducts(MOCK_PRODUCTS.filter((p) => ids.includes(p.id)));
        }
      }

      if (!cancelled) setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [ids]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        Your Wishlist
      </h1>

      {loading ? (
        <p className="text-sm text-neutral-500">Loading…</p>
      ) : products.length === 0 ? (
        <p className="text-neutral-600">
          Your wishlist is empty.{" "}
          <Link href="/" className="text-brand-blue underline">
            Discover products
          </Link>
          .
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
          ))}
        </div>
      )}
    </div>
  );
}
