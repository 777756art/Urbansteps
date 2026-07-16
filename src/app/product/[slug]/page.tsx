import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mockData";
import { getProductRating } from "@/lib/rating";
import { getDiscount } from "@/lib/pricing";
import { ProductGallery } from "@/components/product/ProductGallery";
import { CraftsmanshipCard } from "@/components/product/CraftsmanshipCard";
import { SpecificationsCard } from "@/components/product/SpecificationsCard";
import { DeliveryBenefits } from "@/components/product/DeliveryBenefits";
import { AddToCartForm } from "@/components/AddToCartForm";
import type { Product } from "@/types";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let product: Product | null;
  let categoryName = "Footwear";
  let isLoggedIn = false;

  if (isSupabaseConfigured) {
    const supabase = await createClient();

    const { data } = await supabase
      .from("products")
      .select("*, product_images(*), product_sizes(*)")
      .eq("slug", slug)
      .eq("is_active", true)
      .single();
    product = data as Product | null;

    if (product) {
      const { data: category } = await supabase
        .from("categories")
        .select("name")
        .eq("id", product.category_id)
        .single();
      categoryName = category?.name ?? categoryName;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  } else {
    product = MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
    if (product) {
      categoryName =
        MOCK_CATEGORIES.find((c) => c.id === product!.category_id)?.name ?? categoryName;
    }
  }

  if (!product) {
    notFound();
  }

  const images = [...product.product_images]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((img) => ({ url: img.image_url, alt: img.alt_text || product.name }));
  const sizes = [...product.product_sizes].sort((a, b) =>
    a.size.localeCompare(b.size)
  );

  const { rating, reviews } = getProductRating(product.id);
  const { onSale, discountPct } = getDiscount(product.price, product.compare_at_price);
  const isLeather = categoryName.toLowerCase().includes("leather");

  const specs: Array<[string, string]> = [
    ["Brand", "Urban Steps"],
    ["Category", categoryName],
    ["Material", isLeather ? "Genuine Leather" : "Textile / Synthetic"],
    ["Fit", "Regular Fit"],
    ["Sole", "Rubber"],
    ["Origin", "Made in India"],
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery images={images} productName={product.name} />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-blue uppercase">
              Urban Steps
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-brand-black sm:text-3xl">
              {product.name}
            </h1>
          </div>

          {product.description && (
            <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
          )}

          <div className="flex items-center gap-2 text-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.round(rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-neutral-300"
                  }
                />
              ))}
            </div>
            <span className="font-medium text-brand-black">{rating.toFixed(1)}</span>
            <span className="text-neutral-500">({reviews} Reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-2xl font-semibold text-brand-black sm:text-3xl">
              ₹{Number(product.price).toFixed(2)}
            </p>
            {onSale && (
              <>
                <p className="text-base text-neutral-400 line-through">
                  ₹{Number(product.compare_at_price).toFixed(2)}
                </p>
                <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue">
                  {discountPct}% OFF
                </span>
              </>
            )}
          </div>

          <SpecificationsCard specs={specs} />

          <AddToCartForm
            productId={product.id}
            sizes={sizes}
            stockQuantity={product.stock_quantity}
            isLoggedIn={isLoggedIn}
            redirectPath={`/product/${slug}`}
          />
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-8">
        <CraftsmanshipCard isLeather={isLeather} />
        <DeliveryBenefits />
      </div>
    </div>
  );
}
