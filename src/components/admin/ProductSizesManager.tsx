"use client";

import { useTransition } from "react";
import type { ProductSize } from "@/types";
import { deleteProductSize } from "@/app/admin/(protected)/products/actions";

export function ProductSizesManager({
  productId,
  sizes,
  addAction,
}: {
  productId: string;
  sizes: ProductSize[];
  addAction: (formData: FormData) => void;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-medium text-brand-black">Sizes</h2>

      <div className="flex flex-col divide-y divide-neutral-100 rounded-xl border border-neutral-200">
        {sizes.map((size) => (
          <div key={size.id} className="flex items-center justify-between p-3 text-sm">
            <span className="text-neutral-700">
              {size.size} · stock {size.stock_quantity}
            </span>
            <button
              type="button"
              disabled={isPending}
              onClick={() =>
                startTransition(() => {
                  deleteProductSize(size.id, productId);
                })
              }
              className="text-red-600 hover:underline disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <form action={addAction} className="flex gap-3">
        <input
          name="size"
          required
          placeholder="UK 8"
          className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <input
          name="stock_quantity"
          type="number"
          required
          placeholder="Stock"
          className="w-28 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <button
          type="submit"
          className="rounded-full bg-brand-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
        >
          Add
        </button>
      </form>
    </div>
  );
}
