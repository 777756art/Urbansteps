"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Star, ShoppingBag, Eye } from "lucide-react";
import { useWishlist } from "@/lib/wishlist/WishlistContext";
import { addToCart } from "@/app/product/[slug]/actions";
import { getProductRating } from "@/lib/rating";
import { getDiscount } from "@/lib/pricing";
import type { Product } from "@/types";

export function ProductCard({
  product,
  isLoggedIn,
  onQuickView,
}: {
  product: Product;
  isLoggedIn: boolean;
  onQuickView?: (product: Product) => void;
}) {
  const { has, toggle } = useWishlist();
  const image = product.product_images[0]?.image_url;
  const { onSale, discountPct } = getDiscount(product.price, product.compare_at_price);
  const { rating, reviews } = getProductRating(product.id);
  const wishlisted = has(product.id);

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn) {
      window.location.href = `/login?redirect=/product/${product.slug}`;
      return;
    }

    const defaultSize = product.product_sizes[0]?.size ?? null;
    await addToCart(product.id, defaultSize, 1);
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
  }

  function handleQuickView(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group rounded-2xl bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-lg"
    >
      <Link href={`/product/${product.slug}`} className="flex flex-col gap-3">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-brand-gray">
          {image && (
            <Image
              src={image}
              alt={product.product_images[0]?.alt_text || product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            />
          )}

          {onSale && (
            <span className="absolute left-3 top-3 rounded-full bg-brand-blue px-2.5 py-1 text-[11px] font-semibold text-white shadow">
              -{discountPct}%
            </span>
          )}

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={handleWishlist}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow transition-colors hover:text-brand-blue"
            >
              <Heart size={17} className={wishlisted ? "fill-brand-blue text-brand-blue" : ""} />
            </button>

            {onQuickView && (
              <button
                type="button"
                aria-label="Quick view"
                onClick={handleQuickView}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow transition-colors hover:text-brand-blue"
              >
                <Eye size={16} />
              </button>
            )}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-400">
            Urban Steps
          </p>
          <p className="mt-0.5 truncate text-sm font-medium text-brand-black">{product.name}</p>

          <div className="mt-1 flex items-center gap-1 text-xs text-neutral-500">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="font-medium text-neutral-700">{rating.toFixed(1)}</span>
            <span>({reviews})</span>
          </div>

          <div className="mt-1.5 flex items-center gap-2">
            <p className="text-sm font-semibold text-brand-black">
              ₹{Number(product.price).toFixed(2)}
            </p>
            {onSale && (
              <p className="text-xs text-neutral-400 line-through">
                ₹{Number(product.compare_at_price).toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand-black py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-brand-blue"
      >
        <ShoppingBag size={14} />
        Add to Cart
      </button>
    </motion.div>
  );
}
