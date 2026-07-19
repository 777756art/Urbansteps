import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "@/components/ProductCard";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { Pagination } from "@/components/shop/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product, Category } from "@/types";

const PAGE_SIZE = 12;

function sortInMemory(items: Product[], sort?: string) {
  if (sort === "price_asc") return [...items].sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === "price_desc") return [...items].sort((a, b) => Number(b.price) - Number(a.price));
  return items;
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string; sort?: string; min?: string; max?: string }>;
}) {
  const { category: categorySlug } = await params;
  const { page: pageParam, sort, min, max } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const minPrice = min ? Number(min) : undefined;
  const maxPrice = max ? Number(max) : undefined;

  let category: Category | null;
  let products: Product[] | null;
  let totalCount = 0;
  let allCategories: Category[];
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

    let query = supabase
      .from("products")
      .select("*, product_images(*), product_sizes(*)", { count: "exact" })
      .eq("category_id", category.id)
      .eq("is_active", true);

    if (minPrice != null) query = query.gte("price", minPrice);
    if (maxPrice != null) query = query.lte("price", maxPrice);

    const priceSort = sort === "price_asc" || sort === "price_desc";
    const orderColumn = priceSort ? "price" : "created_at";
    const ascending = sort === "price_asc";

    const from = (page - 1) * PAGE_SIZE;
    const { data: productsData, count } = await query
      .order(orderColumn, { ascending })
      .range(from, from + PAGE_SIZE - 1);
    products = productsData as Product[] | null;
    totalCount = count ?? 0;

    const { data: allCategoriesData } = await supabase.from("categories").select("*").order("name");
    allCategories = (allCategoriesData as Category[] | null) ?? [];

    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  } else {
    category = MOCK_CATEGORIES.find((c) => c.slug === categorySlug) ?? null;
    if (!category) {
      notFound();
    }
    let filtered = MOCK_PRODUCTS.filter((p) => p.category_id === category!.id);
    if (minPrice != null) filtered = filtered.filter((p) => Number(p.price) >= minPrice);
    if (maxPrice != null) filtered = filtered.filter((p) => Number(p.price) <= maxPrice);
    filtered = sortInMemory(filtered, sort);
    totalCount = filtered.length;
    products = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    allCategories = MOCK_CATEGORIES;
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading align="left" eyebrow="Shop" title={category.name} />
        <ShopFilters categories={allCategories} currentCategorySlug={categorySlug} />
      </div>

      {products && products.length > 0 ? (
        <>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
            ))}
          </div>
          <Pagination
            basePath={`/shop/${categorySlug}`}
            currentParams={{ sort, min, max }}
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
