"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "@/types";
import { updateCartItemQuantity, removeCartItem } from "@/app/cart/actions";

export function CartLineItem({
  item,
  selected,
  onToggleSelect,
}: {
  item: CartItem;
  selected: boolean;
  onToggleSelect: (checked: boolean) => void;
}) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [isPending, startTransition] = useTransition();
  const image = item.products.product_images[0]?.image_url;

  function handleQuantityChange(next: number) {
    if (next < 1) return;
    setQuantity(next);
    startTransition(() => {
      updateCartItemQuantity(item.id, next);
    });
  }

  function handleRemove() {
    startTransition(() => {
      removeCartItem(item.id);
    });
  }

  return (
    <div
      className={`flex gap-4 rounded-2xl border p-4 shadow-sm transition-colors duration-200 hover:shadow-md sm:gap-6 sm:p-6 ${
        selected ? "border-[#6B4226] bg-[#F8F4EF]" : "border-neutral-200 bg-white"
      }`}
    >
      <label className="flex cursor-pointer items-start pt-1">
        <span className="sr-only">Select {item.products.name} for checkout</span>
        <input
          type="checkbox"
          checked={selected}
          onChange={(e) => onToggleSelect(e.target.checked)}
          className="h-5 w-5 cursor-pointer rounded border-neutral-300 accent-[#6B4226] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4226]"
        />
      </label>

      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-gray sm:h-28 sm:w-28">
        {image && (
          <Image src={image} alt={item.products.name} fill className="object-cover" />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              href={`/product/${item.products.slug}`}
              className="text-sm font-medium text-brand-black hover:text-brand-blue sm:text-base"
            >
              {item.products.name}
            </Link>
            {item.size && <p className="mt-1 text-xs text-neutral-500">Size: {item.size}</p>}
            <p className="mt-1 text-sm font-semibold text-brand-black">
              ₹{Number(item.products.price).toFixed(2)}
            </p>
          </div>

          <button
            type="button"
            aria-label="Remove item"
            onClick={handleRemove}
            disabled={isPending}
            className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-red-600"
          >
            <Trash2 size={14} />
            Remove
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-neutral-200 px-3 py-1.5">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={isPending}
              onClick={() => handleQuantityChange(quantity - 1)}
              className="flex h-5 w-5 items-center justify-center text-neutral-600 transition-colors hover:text-brand-blue disabled:opacity-30"
            >
              <Minus size={14} />
            </button>
            <span className="w-4 text-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={isPending}
              onClick={() => handleQuantityChange(quantity + 1)}
              className="flex h-5 w-5 items-center justify-center text-neutral-600 transition-colors hover:text-brand-blue disabled:opacity-30"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
