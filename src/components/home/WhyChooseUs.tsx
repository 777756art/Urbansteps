"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, ShieldCheck, Gem } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  { icon: Truck, title: "Free Shipping", description: "On all orders over ₹2000, nationwide." },
  { icon: RotateCcw, title: "Easy Returns", description: "30-day hassle-free return window." },
  { icon: ShieldCheck, title: "Secure Payments", description: "Your transactions are always protected." },
  { icon: Gem, title: "Premium Quality", description: "Crafted with materials built to last." },
];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading eyebrow="Our Promise" title="Why Choose Urban Steps" />

      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center gap-3 rounded-2xl border border-neutral-100 px-4 py-8 text-center shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <feature.icon size={26} />
            </div>
            <h3 className="text-sm font-semibold text-brand-black">{feature.title}</h3>
            <p className="text-xs text-neutral-500">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
