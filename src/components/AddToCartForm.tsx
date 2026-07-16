"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import type { ProductSize } from "@/types";
import { addToCart } from "@/app/product/[slug]/actions";

export function AddToCartForm({
  productId,
  sizes,
  stockQuantity,
  isLoggedIn,
  redirectPath,
}: {
  productId: string;
  sizes: ProductSize[];
  stockQuantity: number;
  isLoggedIn: boolean;
  redirectPath: string;
}) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState(sizes[0]?.size ?? "");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<"cart" | "buy" | null>(null);

  const maxQuantity = useMemo(() => {
    if (sizes.length > 0) {
      const size = sizes.find((s) => s.size === selectedSize);
      return Math.max(size?.stock_quantity ?? 0, 1);
    }
    return Math.max(stockQuantity, 1);
  }, [sizes, selectedSize, stockQuantity]);

  function handleSizeSelect(size: string) {
    setSelectedSize(size);
    setQuantity(1);
  }

  function changeQuantity(delta: number) {
    setQuantity((q) => Math.min(Math.max(q + delta, 1), maxQuantity));
  }

  async function submit(mode: "cart" | "buy") {
    if (!isLoggedIn) {
      router.push(`/login?redirect=${encodeURIComponent(redirectPath)}`);
      return;
    }

    setLoading(mode);
    setMessage(null);

    const result = await addToCart(
      productId,
      sizes.length > 0 ? selectedSize : null,
      quantity
    );

    setLoading(null);

    if (result.error) {
      setMessage(result.error);
      return;
    }

    if (mode === "buy") {
      router.push("/checkout");
      return;
    }

    setMessage("Added to cart.");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      {sizes.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-brand-black">Available Sizes</span>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                disabled={s.stock_quantity === 0}
                onClick={() => handleSizeSelect(s.size)}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  selectedSize === s.size
                    ? "border-brand-black bg-brand-black text-white"
                    : "border-neutral-300 text-neutral-700 hover:border-brand-black"
                } ${s.stock_quantity === 0 ? "cursor-not-allowed opacity-40" : ""}`}
              >
                {s.size.replace(/^UK\s*/i, "")}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-brand-black">Quantity</span>
        <div className="flex w-fit items-center gap-4 rounded-xl border border-neutral-300 px-3 py-2">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => changeQuantity(-1)}
            disabled={quantity <= 1}
            className="flex h-6 w-6 items-center justify-center text-neutral-600 transition-colors hover:text-brand-blue disabled:opacity-30"
          >
            <Minus size={16} />
          </button>
          <span className="w-5 text-center text-sm font-medium">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => changeQuantity(1)}
            disabled={quantity >= maxQuantity}
            className="flex h-6 w-6 items-center justify-center text-neutral-600 transition-colors hover:text-brand-blue disabled:opacity-30"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row">
        <button
          type="button"
          onClick={() => submit("cart")}
          disabled={loading !== null || (sizes.length > 0 && !selectedSize)}
          className="flex-1 rounded-full bg-brand-black px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-brand-blue active:scale-95 disabled:opacity-50"
        >
          {loading === "cart" ? "Adding…" : "Add to Cart"}
        </button>
        <button
          type="button"
          onClick={() => submit("buy")}
          disabled={loading !== null || (sizes.length > 0 && !selectedSize)}
          className="flex-1 rounded-full border border-brand-black px-6 py-3.5 text-sm font-medium text-brand-black transition-all duration-300 hover:bg-brand-black hover:text-white active:scale-95 disabled:opacity-50"
        >
          {loading === "buy" ? "Processing…" : "Buy Now"}
        </button>
      </div>

      {message && <p className="text-sm text-neutral-600">{message}</p>}
    </div>
  );
}
