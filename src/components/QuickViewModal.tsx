"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star } from "lucide-react";
import type { Product } from "@/types";

export function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const image = product?.product_images[0]?.image_url;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-2"
          >
            <div className="relative aspect-square bg-brand-gray">
              {image && (
                <Image
                  src={image}
                  alt={product.product_images[0]?.alt_text || product.name}
                  fill
                  className="object-cover"
                />
              )}
            </div>

            <div className="flex flex-col gap-4 p-6">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-brand-gray"
              >
                <X size={18} />
              </button>

              <div>
                <div className="mb-1 flex items-center gap-1 text-xs text-neutral-500">
                  <Star size={13} className="fill-amber-400 text-amber-400" />
                  <span className="font-medium text-neutral-700">4.8</span>
                </div>
                <h3 className="text-lg font-semibold text-brand-black">{product.name}</h3>
                <p className="mt-1 text-xl font-semibold text-brand-black">
                  ₹{Number(product.price).toFixed(2)}
                </p>
              </div>

              {product.description && (
                <p className="text-sm text-neutral-500">{product.description}</p>
              )}

              <Link
                href={`/product/${product.slug}`}
                className="mt-auto rounded-full bg-brand-black py-3 text-center text-sm font-medium text-white transition-colors hover:bg-brand-blue"
              >
                View Full Details
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
