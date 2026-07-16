"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Layers, Feather, ShieldCheck, Sparkles, Wind } from "lucide-react";

export function CraftsmanshipCard({ isLeather }: { isLeather: boolean }) {
  const tagline = isLeather
    ? "Handcrafted from genuine leather for a look that only gets better with time."
    : "Engineered with breathable, lightweight materials for all-day movement.";

  const features = isLeather
    ? [
        { icon: Layers, label: "Genuine Leather", caption: "Premium full-grain leather." },
        { icon: Feather, label: "Lightweight", caption: "Comfort for all-day wear." },
        { icon: ShieldCheck, label: "Anti-slip Sole", caption: "Superior grip and stability." },
        { icon: Sparkles, label: "Handcrafted", caption: "Made by skilled artisans." },
      ]
    : [
        { icon: Wind, label: "Breathable Mesh", caption: "Airflow that keeps you cool." },
        { icon: Feather, label: "Lightweight", caption: "Comfort for all-day wear." },
        { icon: ShieldCheck, label: "Anti-slip Sole", caption: "Superior grip and stability." },
        { icon: Sparkles, label: "Skilled Craftsmanship", caption: "Made by skilled artisans." },
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="rounded-[24px] bg-gradient-to-br from-brand-blue/30 via-neutral-200 to-brand-blue/20 p-[1px] shadow-xl"
    >
      <div className="relative overflow-hidden rounded-[23px] bg-white">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-amber-200/30 blur-3xl" />

        <div className="relative grid grid-cols-1 gap-8 p-8 backdrop-blur-sm sm:p-10 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col justify-center gap-4">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-blue">
              <Award size={13} />
              PREMIUM QUALITY
            </span>

            <h2 className="text-2xl font-semibold tracking-tight text-brand-black sm:text-3xl">
              Premium Craftsmanship
            </h2>

            <p className="text-sm leading-relaxed text-neutral-500">{tagline}</p>

            <button
              type="button"
              className="group mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand-black transition-colors hover:text-brand-blue"
            >
              Learn More
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map(({ icon: Icon, label, caption }) => (
              <div
                key={label}
                className="group rounded-2xl border border-white/60 bg-white/60 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition-transform duration-300 group-hover:rotate-12">
                  <Icon size={18} />
                </span>
                <p className="mt-3 text-sm font-semibold text-brand-black">{label}</p>
                <p className="mt-0.5 text-xs leading-snug text-neutral-500">{caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
