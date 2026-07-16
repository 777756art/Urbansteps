import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "@/components/ProductCard";
import { Pagination } from "@/components/shop/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product, Category } from "@/types";

const PAGE_SIZE = 12;

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { category: categorySlug } = await params;
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  let category: Category | null;
  let products: Product[] | null;
  let totalCount = 0;
  let isLoggedIn = false;

  if (isSupabaseConfigured) {
    const supabase = await createClient();

    const { data: categoryData } = await supabase
      .from("categories")
      .select("*")
      .eq("slug", categorySlug)
      .single();
    category = categoryData;

    if (!category) {
      notFound();
    }

    const from = (page - 1) * PAGE_SIZE;
    const { data: productsData, count } = await supabase
      .from("products")
      .select("*, product_images(*), product_sizes(*)", { count: "exact" })
      .eq("category_id", category.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
    products = productsData as Product[] | null;
    totalCount = count ?? 0;

    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  } else {
    category = MOCK_CATEGORIES.find((c) => c.slug === categorySlug) ?? null;
    if (!category) {
      notFound();
    }
    const filtered = MOCK_PRODUCTS.filter((p) => p.category_id === category!.id);
    totalCount = filtered.length;
    products = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading align="left" eyebrow="Shop" title={category.name} />

      {products && products.length > 0 ? (
        <>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
            ))}
          </div>
          <Pagination
            basePath={`/shop/${categorySlug}`}
            currentParams={{}}
            page={page}
            totalPages={totalPages}
          />
        </>
      ) : (
        <p className="mt-10 text-neutral-600">No products in this category yet.</p>
      )}
    </div>
  );
}
