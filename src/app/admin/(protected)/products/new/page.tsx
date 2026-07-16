import { createClient } from "@/lib/supabase/server";
import { createProduct } from "../actions";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { Category } from "@/types";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">New Product</h1>

      <form
        action={createProduct}
        className="flex max-w-xl flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm"
      >
        {error && <p className="text-sm text-red-600">{error}</p>}

        <input
          name="name"
          required
          placeholder="Name"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />

        <select
          name="category_id"
          required
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        >
          {(categories as Category[] | null)?.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <textarea
          name="description"
          placeholder="Description"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            name="price"
            type="number"
            step="0.01"
            required
            placeholder="Price"
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
          <input
            name="compare_at_price"
            type="number"
            step="0.01"
            placeholder="Compare-at price (optional)"
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            name="sku"
            placeholder="SKU (optional)"
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
          <input
            name="stock_quantity"
            type="number"
            placeholder="Stock quantity"
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </div>

        <ImageUploadField name="image_url" placeholder="Main image — paste a path or upload a file" />

        <textarea
          name="sizes"
          placeholder={"Sizes, one per line as: size,stock\nUK 6,10\nUK 7,10"}
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          rows={5}
        />

        <button
          type="submit"
          className="mt-2 self-start rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}
