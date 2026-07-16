"use client";

import { useMemo, useState } from "react";
import { CartLineItem } from "@/components/CartLineItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import type { CartItem } from "@/types";

export function CartWithSelection({ items }: { items: CartItem[] }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.has(item.id)),
    [items, selectedIds]
  );

  const totalItems = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + Number(item.products.price) * item.quantity,
    0
  );
  const discount = selectedItems.reduce((sum, item) => {
    const compareAt = item.products.compare_at_price;
    if (compareAt == null || Number(compareAt) <= Number(item.products.price)) return sum;
    return sum + (Number(compareAt) - Number(item.products.price)) * item.quantity;
  }, 0);

  const allSelected = items.length > 0 && selectedIds.size === items.length;
  const hasSelection = selectedIds.size > 0;

  function toggleItem(id: string, checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelectedIds(checked ? new Set(items.map((item) => item.id)) : new Set());
  }

  const checkoutHref =
    selectedItems.length > 0
      ? `/checkout?items=${selectedItems.map((item) => item.id).join(",")}`
      : "/checkout";

  return (
    <div className="grid grid-cols-1 items-start gap-8 pb-24 lg:grid-cols-12 lg:pb-0">
      <div className="flex flex-col gap-4 lg:col-span-8">
        <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm font-medium text-neutral-700">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => toggleAll(e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded border-neutral-300 accent-[#6B4226] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4226]"
          />
          Select All
        </label>

        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <CartLineItem
              key={item.id}
              item={item}
              selected={selectedIds.has(item.id)}
              onToggleSelect={(checked) => toggleItem(item.id, checked)}
            />
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:col-span-4">
        {!hasSelection && (
          <p className="mb-4 rounded-xl bg-neutral-100 px-4 py-3 text-sm text-neutral-600">
            No products selected for checkout.
          </p>
        )}
        <OrderSummary
          totalItems={totalItems}
          subtotal={subtotal}
          discount={discount}
          checkoutHref={checkoutHref}
          disabled={!hasSelection}
        />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden">
        {hasSelection ? (
          <a
            href={checkoutHref}
            className="flex w-full items-center justify-center rounded-full bg-[#6B4226] py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#4B2E1F]"
          >
            Checkout · ₹{subtotal.toFixed(2)}
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center rounded-full bg-neutral-300 py-3.5 text-sm font-medium text-white opacity-50"
          >
            Select a Product
          </button>
        )}
      </div>
    </div>
  );
}
