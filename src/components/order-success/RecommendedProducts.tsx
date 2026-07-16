"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import type { Product } from "@/types";

export function RecommendedProducts({
  products,
  isLoggedIn,
}: {
  products: Product[];
  isLoggedIn: boolean;
}) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (products.length === 0) return null;

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-brand-black">You may also like</h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isLoggedIn={isLoggedIn}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
