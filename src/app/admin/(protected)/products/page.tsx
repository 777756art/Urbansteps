import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductList } from "@/components/admin/ProductList";
import { PageHeader } from "@/components/ui/PageHeader";
import type { AdminProduct } from "@/types";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*, product_images(*), product_sizes(*), categories(name)")
    .order("created_at", { ascending: false });

  const list = (products as AdminProduct[] | null) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Products"
        subtitle={`${list.length} product${list.length === 1 ? "" : "s"}`}
        action={
          <Link
            href="/admin/products/new"
            className="flex w-fit items-center gap-2 rounded-full bg-brand-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
          >
            <Plus size={16} />
            Add Product
          </Link>
        }
      />

      <ProductList products={list} />
    </div>
  );
}
