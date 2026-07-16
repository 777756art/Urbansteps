import { createClient } from "@/lib/supabase/server";
import { CategoryList } from "@/components/admin/CategoryList";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { createCategory } from "./actions";
import type { AdminCategory } from "@/types";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*, products(count)")
    .order("name");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Categories</h1>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <CategoryList categories={(categories as AdminCategory[] | null) ?? []} />

      <form
        action={createCategory}
        className="flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm"
      >
        <input
          name="name"
          required
          placeholder="Category name"
          className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <ImageUploadField name="image_url" placeholder="Image (optional) — paste a URL or upload a file" />
        <button
          type="submit"
          className="self-start rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
        >
          Add Category
        </button>
      </form>
    </div>
  );
}
