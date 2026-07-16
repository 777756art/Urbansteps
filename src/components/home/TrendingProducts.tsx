"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import type { Product } from "@/types";

export function TrendingProducts({
  products,
  isLoggedIn,
}: {
  products: Product[];
  isLoggedIn: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  function scrollBy(amount: number) {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="bg-brand-gray py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Trending Now"
            title="Trending Products"
            subtitle="What everyone's adding to their cart this week."
          />
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              aria-label="Scroll left"
              onClick={() => scrollBy(-320)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-700 shadow transition-colors hover:text-brand-blue"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Scroll right"
              onClick={() => scrollBy(320)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-700 shadow transition-colors hover:text-brand-blue"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div key={product.id} className="w-48 shrink-0 snap-start sm:w-56">
              <ProductCard
                product={product}
                isLoggedIn={isLoggedIn}
                onQuickView={setQuickViewProduct}
              />
            </div>
          ))}
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  );
}
