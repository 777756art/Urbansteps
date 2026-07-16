import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductList } from "@/components/admin/ProductList";
import type { AdminProduct } from "@/types";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*, product_images(*), product_sizes(*), categories(name)")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-brand-black">Products</h1>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 rounded-full bg-brand-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
        >
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      <ProductList products={(products as AdminProduct[] | null) ?? []} />
    </div>
  );
}
