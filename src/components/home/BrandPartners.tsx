"use client";

import { motion } from "framer-motion";

const BRANDS = ["Nike", "Adidas", "Puma", "Reebok", "New Balance"];

export function BrandPartners() {
  return (
    <section className="border-y border-neutral-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-8 text-center text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
          Trusted Brand Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {BRANDS.map((brand, i) => (
            <motion.span
              key={brand}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-xl font-bold tracking-tight text-neutral-300 grayscale transition-all duration-300 hover:text-brand-black hover:grayscale-0 sm:text-2xl"
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
