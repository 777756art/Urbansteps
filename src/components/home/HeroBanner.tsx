"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, ShieldCheck, Star, RotateCcw } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Truck, label: "Free Shipping" },
  { icon: ShieldCheck, label: "Secure Payment" },
  { icon: Star, label: "Premium Quality" },
  { icon: RotateCcw, label: "Easy Returns" },
];

export function HeroBanner() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B4226]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
              New Collection
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              Premium Products for Everyday Life
            </h1>

            <p className="mx-auto mt-5 max-w-md text-base text-neutral-500 lg:mx-0">
              Find quality products with modern designs, affordable prices, and
              fast delivery.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/shop"
                className="w-full rounded-full bg-[#6B4226] px-8 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4B2E1F] hover:shadow-lg sm:w-auto"
              >
                Shop Now
              </Link>
              <Link
                href="/shop/leather-shoes"
                className="w-full rounded-full border border-[#6B4226] px-8 py-3.5 text-center text-sm font-semibold text-[#6B4226] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5F1EC] sm:w-auto"
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[20px] bg-[#F5F1EC] shadow-xl"
          >
            <Image
              src="/images/leather-shoes/1.jpg"
              alt="Featured Urban Steps product"
              fill
              priority
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(min-width: 1024px) 40vw, 85vw"
            />
          </motion.div>
        </div>
      </div>

      <div className="border-t border-neutral-100 bg-[#F5F1EC]/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 py-6 sm:px-6">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm font-medium text-neutral-600">
              <Icon size={16} className="text-[#6B4226]" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
