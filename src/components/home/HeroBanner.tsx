"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Feather, Truck, Star } from "lucide-react";
import { RippleButton } from "@/components/ui/RippleButton";

const GRAIN_URL =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

const TRUST_ITEMS = ["100% Genuine Leather", "Free Shipping", "Easy Returns"];

const MARQUEE_ITEMS = [
  "PREMIUM LEATHER",
  "HANDCRAFTED",
  "MODERN DESIGN",
  "EVERYDAY COMFORT",
  "MADE IN INDIA",
];

export function HeroBanner() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#FAF8F5] pt-12 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
          style={{ background: "linear-gradient(150deg, #C9A27E 0%, #6B3F23 100%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{ backgroundImage: `url("${GRAIN_URL}")` }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-[-12%] top-1/2 hidden h-[560px] w-[560px] -translate-y-1/2 opacity-25 blur-3xl md:block"
          style={{
            background: "#8B5E3C",
            borderRadius: "48% 52% 62% 38% / 52% 46% 54% 48%",
          }}
        />

        <div className="relative flex flex-1 items-center px-4 py-14 sm:px-6">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 md:grid-cols-[45%_55%]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-center md:text-left"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
                New Collection 2026
              </p>
              <p className="mt-2 text-sm font-medium italic text-[#7A5230]">
                Crafted with Purpose
              </p>

              <h1 className="mt-5 text-5xl font-bold leading-[0.95] tracking-tight text-[#4B2E1F] sm:text-6xl md:text-7xl">
                Wear
                <br />
                Confidence.
              </h1>
              <p className="mt-3 text-2xl font-light italic leading-tight text-[#6F6F6F] sm:text-3xl">
                Every
                <br />
                Single
                <br />
                Day.
              </p>

              <p className="mx-auto mt-6 max-w-md text-sm text-[#6F6F6F] sm:text-base md:mx-0">
                Luxury handcrafted leather footwear designed for professionals
                who appreciate timeless style, premium materials, and
                everyday comfort.
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <Link href="/shop">
                  <RippleButton variant="primary" className="hover:-translate-y-1">
                    Shop Collection
                  </RippleButton>
                </Link>
                <Link href="/shop/leather-shoes">
                  <RippleButton variant="outline" className="hover:-translate-y-1">
                    Explore Story
                  </RippleButton>
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:justify-start">
                <div className="flex items-center gap-1.5">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-neutral-700">4.9 Rating</span>
                </div>
                {TRUST_ITEMS.map((item) => (
                  <span key={item} className="flex items-center gap-4">
                    <span className="h-3.5 w-px bg-[#E7DED3]" />
                    <span className="text-sm text-[#6F6F6F]">{item}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="relative mx-auto flex w-full max-w-md items-center justify-center md:max-w-none"
            >
              <div
                aria-hidden
                className="absolute h-[26rem] w-[26rem] rounded-full border border-[#4B2E1F]/10 md:border-white/40"
              />

              <motion.div
                aria-hidden
                className="absolute h-72 w-72 rounded-full blur-2xl sm:h-80 sm:w-80"
                animate={{ opacity: [0.6, 0.85, 0.6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #C9A27E, #6B3F23 70%)",
                }}
              />

              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-square w-full max-w-[19rem] overflow-hidden rounded-full shadow-2xl sm:max-w-sm"
              >
                <Image
                  src="/images/leather-shoes/1.jpg"
                  alt="Handcrafted Urban Steps leather shoe"
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 640px) 24rem, 80vw"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute left-0 top-4 flex items-center gap-2 rounded-full border border-[#E7DED3] bg-white px-4 py-2 text-xs font-medium text-[#4B2E1F] shadow-md sm:-left-4"
              >
                <Feather size={14} className="text-[#7A5230]" />
                Genuine Leather
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="absolute bottom-4 right-0 flex items-center gap-2 rounded-full border border-[#E7DED3] bg-white px-4 py-2 text-xs font-medium text-[#4B2E1F] shadow-md sm:-right-4"
              >
                <Truck size={14} className="text-[#7A5230]" />
                Free Shipping
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="flex h-[60px] items-center overflow-hidden bg-[#EFE7DD]">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="mx-6 text-xs font-medium uppercase tracking-[4px] text-[#4B2E1F]"
            >
              {item} <span className="text-[#7A5230]">•</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
