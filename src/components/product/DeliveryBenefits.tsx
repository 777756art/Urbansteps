"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";

const BENEFITS = [
  { icon: Truck, title: "Free Shipping", caption: "Free delivery across India." },
  { icon: RotateCcw, title: "Easy Returns", caption: "7-day hassle-free returns." },
  { icon: ShieldCheck, title: "Secure Payments", caption: "100% secure checkout." },
];

export function DeliveryBenefits() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {BENEFITS.map(({ icon: Icon, title, caption }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="rounded-[20px] bg-gradient-to-br from-brand-blue/25 to-neutral-200 p-[1px] shadow-sm"
        >
          <div className="flex items-center gap-3 rounded-[19px] bg-white/70 p-4 backdrop-blur-md transition-transform duration-300 hover:scale-[1.03]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <Icon size={16} />
            </span>
            <div>
              <p className="text-sm font-semibold text-brand-black">{title}</p>
              <p className="text-xs text-neutral-500">{caption}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
