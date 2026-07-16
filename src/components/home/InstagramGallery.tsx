"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const IMAGES = [
  "/images/leather-shoes/1.jpg",
  "/images/normal-shoes/1.jpg",
  "/images/leather-shoes/2.jpg",
  "/images/normal-shoes/2.jpg",
  "/images/leather-shoes/3.jpg",
  "/images/normal-shoes/3.jpg",
];

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading
        eyebrow="@urbansteps"
        title="Follow Our Journey"
        subtitle="Tag us for a chance to be featured."
      />

      <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
        {IMAGES.map((src, i) => (
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            key={src + i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="group relative aspect-square overflow-hidden rounded-xl bg-brand-gray"
          >
            <Image
              src={src}
              alt="Urban Steps on Instagram"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(min-width: 768px) 16vw, 33vw"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
              <InstagramIcon
                size={22}
                className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
