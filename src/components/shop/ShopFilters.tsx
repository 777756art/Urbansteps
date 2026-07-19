"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Category } from "@/types";

const PRICE_RANGES = [
  { label: "Any Price", min: "", max: "" },
  { label: "Under ₹1,500", min: "0", max: "1500" },
  { label: "₹1,500 – ₹3,000", min: "1500", max: "3000" },
  { label: "Over ₹3,000", min: "3000", max: "" },
];

const SORT_OPTIONS = [
  { label: "Newest", value: "" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

export function ShopFilters({
  categories,
  currentCategorySlug,
}: {
  categories: Category[];
  currentCategorySlug?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function pushParams(next: URLSearchParams, path?: string) {
    next.delete("page");
    const qs = next.toString();
    router.push(`${path ?? window.location.pathname}${qs ? `?${qs}` : ""}`);
  }

  function handleCategoryChange(slug: string) {
    pushParams(new URLSearchParams(searchParams), slug ? `/shop/${slug}` : "/shop");
  }

  function handlePriceChange(value: string) {
    const range = PRICE_RANGES.find((r) => `${r.min}-${r.max}` === value);
    const next = new URLSearchParams(searchParams);
    if (range?.min) next.set("min", range.min);
    else next.delete("min");
    if (range?.max) next.set("max", range.max);
    else next.delete("max");
    pushParams(next);
  }

  function handleSortChange(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("sort", value);
    else next.delete("sort");
    pushParams(next);
  }

  const currentMin = searchParams.get("min") ?? "";
  const currentMax = searchParams.get("max") ?? "";
  const currentPriceValue = `${currentMin}-${currentMax}`;

  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={currentCategorySlug ?? ""}
        onChange={(e) => handleCategoryChange(e.target.value)}
        aria-label="Filter by category"
        className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 outline-none focus:border-brand-blue"
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      <select
        value={currentPriceValue}
        onChange={(e) => handlePriceChange(e.target.value)}
        aria-label="Filter by price"
        className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 outline-none focus:border-brand-blue"
      >
        {PRICE_RANGES.map((range) => (
          <option key={range.label} value={`${range.min}-${range.max}`}>
            {range.label}
          </option>
        ))}
      </select>

      <select
        value={searchParams.get("sort") ?? ""}
        onChange={(e) => handleSortChange(e.target.value)}
        aria-label="Sort products"
        className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 outline-none focus:border-brand-blue"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
