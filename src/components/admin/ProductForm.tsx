"use client";

import { useState } from "react";
import type { Category, ProductRow } from "@/types";

export function ProductForm({
  product,
  categories,
  action,
}: {
  product: ProductRow;
  categories: Category[];
  action: (formData: FormData) => void;
}) {
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    await action(formData);
    setMessage("Saved.");
  }

  return (
    <form
      action={handleSubmit}
      className="flex max-w-xl flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm"
    >
      <input
        name="name"
        required
        defaultValue={product.name}
        placeholder="Name"
        className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
      />

      <select
        name="category_id"
        required
        defaultValue={product.category_id}
        className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
      >
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <textarea
        name="description"
        defaultValue={product.description ?? ""}
        placeholder="Description"
        className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          name="price"
          type="number"
          step="0.01"
          required
          defaultValue={product.price}
          placeholder="Price"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <input
          name="compare_at_price"
          type="number"
          step="0.01"
          defaultValue={product.compare_at_price ?? ""}
          placeholder="Compare-at price (optional)"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input
          name="sku"
          defaultValue={product.sku ?? ""}
          placeholder="SKU (optional)"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <input
          name="stock_quantity"
          type="number"
          defaultValue={product.stock_quantity}
          placeholder="Stock quantity"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-neutral-700">
        <input type="checkbox" name="is_active" defaultChecked={product.is_active} />
        Active (visible in storefront)
      </label>

      {message && <p className="text-sm text-green-700">{message}</p>}

      <button
        type="submit"
        className="mt-2 self-start rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
      >
        Save Changes
      </button>
    </form>
  );
}
