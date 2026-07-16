"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES = [
  { name: "Sneakers", href: "/shop/normal-shoes", image: "/images/normal-shoes/1.jpg" },
  { name: "Running Shoes", href: "/shop/normal-shoes", image: "/images/normal-shoes/3.jpg" },
  { name: "Leather Shoes", href: "/shop/leather-shoes", image: "/images/leather-shoes/1.jpg" },
  { name: "Slippers", href: "/shop", image: "/images/normal-shoes/2.jpg" },
  { name: "Sandals", href: "/shop/sandals", image: "/images/sandals/1.jpg" },
];

export function FeaturedCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading
        eyebrow="Browse"
        title="Featured Categories"
        subtitle="Find your perfect pair across every style we carry."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-5">
        {CATEGORIES.map((category, i) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link href={category.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand-gray">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(min-width: 768px) 20vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                <p className="absolute bottom-4 left-4 text-sm font-semibold text-white sm:text-base">
                  {category.name}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
