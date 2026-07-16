"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const REVIEWS = [
  {
    name: "Ananya R.",
    role: "Verified Buyer",
    quote:
      "The most comfortable pair of leather shoes I've owned. The fit is perfect and they look even better in person.",
    rating: 5,
  },
  {
    name: "Karthik M.",
    role: "Verified Buyer",
    quote:
      "Ordered the running shoes for daily training — lightweight, breathable, and the delivery was surprisingly fast.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Verified Buyer",
    quote:
      "Urban Steps has become my go-to for footwear. Premium quality without the premium markup.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col gap-4 rounded-2xl bg-brand-gray p-6"
          >
            <Quote size={24} className="text-brand-blue" />
            <p className="text-sm text-neutral-600">{review.quote}</p>
            <div className="mt-auto flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-black">{review.name}</p>
                <p className="text-xs text-neutral-500">{review.role}</p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className={
                      idx < review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-neutral-300"
                    }
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
