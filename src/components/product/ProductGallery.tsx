"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

// We only have one real photo per shoe (no separate per-colorway photography yet),
// so each "color variant" is the same base photo rendered through a distinct CSS
// filter tuned to read as that leather tone — swap in real photo URLs per color
// the moment they exist, no other code needs to change.
const COLOR_VARIANTS = [
  { label: "Classic Brown", filter: "saturate(1.15) brightness(1) sepia(0.15)" },
  { label: "Midnight Black", filter: "grayscale(0.9) brightness(0.55) contrast(1.25)" },
  { label: "Tan Leather", filter: "sepia(0.6) saturate(1.6) brightness(1.2)" },
  { label: "Burgundy", filter: "sepia(0.45) hue-rotate(300deg) saturate(2.2) brightness(0.85)" },
];

interface GalleryImage {
  url: string;
  alt: string;
}

export function ProductGallery({
  images,
  productName,
}: {
  images: GalleryImage[];
  productName: string;
}) {
  const [selected, setSelected] = useState(0);
  const baseImage = images[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="group relative aspect-square w-full overflow-hidden rounded-2xl bg-brand-gray">
        <AnimatePresence mode="wait">
          {baseImage && (
            <motion.div
              key={selected}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={baseImage.url}
                alt={`${productName} — ${COLOR_VARIANTS[selected].label}`}
                fill
                priority
                style={{ filter: COLOR_VARIANTS[selected].filter }}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-2.5">
        {COLOR_VARIANTS.map((variant, i) => (
          <button
            key={variant.label}
            type="button"
            onClick={() => setSelected(i)}
            aria-label={variant.label}
            title={variant.label}
            className={`relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border shadow-sm transition-all duration-200 ${
              selected === i
                ? "border-2 border-brand-black"
                : "border border-neutral-200 hover:border-neutral-300"
            }`}
          >
            {baseImage && (
              <Image
                src={baseImage.url}
                alt={variant.label}
                fill
                style={{ filter: variant.filter }}
                className="object-cover transition-transform duration-300 hover:scale-110"
                sizes="56px"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
