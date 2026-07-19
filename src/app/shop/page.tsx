import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "@/components/ProductCard";
import { CategoryTiles, type CategoryTile } from "@/components/shop/CategoryTiles";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { Pagination } from "@/components/shop/Pagination";
import { BestSellers } from "@/components/home/BestSellers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category, Product } from "@/types";

const PAGE_SIZE = 12;

function sortInMemory(items: Product[], sort?: string) {
  if (sort === "price_asc") return [...items].sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === "price_desc") return [...items].sort((a, b) => Number(b.price) - Number(a.price));
  return items;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    sale?: string;
    sort?: string;
    page?: string;
    min?: string;
    max?: string;
  }>;
}) {
  const { q, sale, sort, page: pageParam, min, max } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const minPrice = min ? Number(min) : undefined;
  const maxPrice = max ? Number(max) : undefined;

  let products: Product[];
  let totalCount: number;
  let allActiveProducts: Pick<Product, "id" | "name" | "category_id">[];
  let categories: Category[];
  let isLoggedIn = false;

  if (isSupabaseConfigured) {
    const supabase = await createClient();

    let query = supabase
      .from("products")
      .select("*, product_images(*), product_sizes(*)", { count: "exact" })
      .eq("is_active", true);

    if (q) query = query.ilike("name", `%${q}%`);
    if (minPrice != null) query = query.gte("price", minPrice);
    if (maxPrice != null) query = query.lte("price", maxPrice);

    const priceSort = sort === "price_asc" || sort === "price_desc";
    const orderColumn = priceSort ? "price" : "created_at";
    const ascending = sort === "price_asc" ? true : sort === "price_desc" ? false : sort !== "new";

    if (sale === "true") {
      // compare_at_price vs price can't be compared in a single .filter(), so
      // fetch the matching set and paginate the sale-filtered results in memory.
      const { data } = await query.order(orderColumn, { ascending });
      const filtered = ((data as Product[] | null) ?? []).filter(
        (p) => p.compare_at_price != null && Number(p.compare_at_price) > Number(p.price)
      );
      totalCount = filtered.length;
      products = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    } else {
      const from = (page - 1) * PAGE_SIZE;
      const { data, count } = await query
        .order(orderColumn, { ascending })
        .range(from, from + PAGE_SIZE - 1);
      products = (data as Product[] | null) ?? [];
      totalCount = count ?? products.length;
    }

    const { data: allProductsData } = await supabase
      .from("products")
      .select("id, name, category_id")
      .eq("is_active", true);
    allActiveProducts = allProductsData ?? [];

    const { data: categoriesData } = await supabase.from("categories").select("*").order("name");
    categories = (categoriesData as Category[] | null) ?? [];

    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  } else {
    let filtered = MOCK_PRODUCTS.filter((p) =>
      q ? p.name.toLowerCase().includes(q.toLowerCase()) : true
    );
    if (minPrice != null) filtered = filtered.filter((p) => Number(p.price) >= minPrice);
    if (maxPrice != null) filtered = filtered.filter((p) => Number(p.price) <= maxPrice);
    if (sale === "true") {
      filtered = filtered.filter(
        (p) => p.compare_at_price != null && Number(p.compare_at_price) > Number(p.price)
      );
    }
    filtered = sortInMemory(filtered, sort);
    totalCount = filtered.length;
    products = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    allActiveProducts = MOCK_PRODUCTS;
    categories = MOCK_CATEGORIES;
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  let bestSellers: Product[] = [];
  if (!q && sale !== "true" && page === 1) {
    if (isSupabaseConfigured) {
      const supabase = await createClient();
      const { data } = await supabase
        .from("products")
        .select("*, product_images(*), product_sizes(*)")
        .eq("is_active", true)
        .order("created_at", { ascending: true })
        .limit(8);
      bestSellers = (data as Product[] | null) ?? [];
    } else {
      bestSellers = MOCK_PRODUCTS.slice(0, 8);
    }
  }

  // The catalog only has two real DB categories (Leather Shoes / Normal Shoes), so
  // these four browsing tiles are heuristic groupings by product name/category —
  // not a separate taxonomy. Every tile links to a real, working /shop query.
  // Counts are computed from the full active catalog, independent of the current page.
  const leatherIds = new Set(
    allActiveProducts.filter((p) => /oxford|derby|chelsea/i.test(p.name)).map((p) => p.category_id)
  );
  const categoryTiles: CategoryTile[] = [
    {
      label: "Leather Shoes",
      image: "/images/leather-shoes/1.jpg",
      href: "/shop/leather-shoes",
      count: allActiveProducts.filter((p) => leatherIds.has(p.category_id)).length,
    },
    {
      label: "Formal Shoes",
      image: "/images/leather-shoes/1.jpg",
      href: "/shop?q=oxford",
      count: allActiveProducts.filter((p) => /oxford|derby/i.test(p.name)).length,
    },
    {
      label: "Casual Shoes",
      image: "/images/normal-shoes/2.jpg",
      href: "/shop?q=canvas",
      count: allActiveProducts.filter((p) => /slip-on|canvas/i.test(p.name)).length,
    },
    {
      label: "Sneakers",
      image: "/images/normal-shoes/1.jpg",
      href: "/shop?q=sneaker",
      count: allActiveProducts.filter((p) => /sneaker/i.test(p.name)).length,
    },
  ];

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Shop All"
            title={q ? `Results for "${q}"` : sale === "true" ? "On Sale" : "All Shoes"}
          />
          <ShopFilters categories={categories} />
        </div>

        {!q && sale !== "true" && (
          <div className="mt-8">
            <CategoryTiles tiles={categoryTiles} />
          </div>
        )}

        {products.length === 0 ? (
          <p className="mt-10 text-sm text-neutral-500">No products found.</p>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
              ))}
            </div>
            <Pagination
              basePath="/shop"
              currentParams={{ q, sale, sort, min, max }}
              page={page}
              totalPages={totalPages}
            />
          </>
        )}
      </div>

      {bestSellers.length > 0 && (
        <BestSellers products={bestSellers} isLoggedIn={isLoggedIn} />
      )}
    </div>
  );
}
