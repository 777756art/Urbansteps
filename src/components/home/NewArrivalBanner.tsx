"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RippleButton } from "@/components/ui/RippleButton";

export function NewArrivalBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative flex flex-col items-center overflow-hidden rounded-3xl bg-brand-black px-6 py-12 text-center sm:px-12 md:flex-row md:justify-between md:text-left"
      >
        <div className="relative z-10">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand-blue uppercase">
            Just Dropped
          </p>
          <h3 className="max-w-md text-2xl font-semibold text-white sm:text-3xl">
            The New Arrival Collection is Here
          </h3>
          <p className="mt-3 max-w-md text-sm text-neutral-400">
            Fresh silhouettes, premium materials — discover what&apos;s new before it&apos;s gone.
          </p>
          <Link href="/shop?sort=new" className="mt-6 inline-block">
            <RippleButton variant="secondary">Shop New Arrivals</RippleButton>
          </Link>
        </div>

        <div className="relative mt-8 h-40 w-40 shrink-0 md:mt-0 md:h-52 md:w-52">
          <Image
            src="/images/normal-shoes/3.jpg"
            alt="New arrival shoe"
            fill
            className="rounded-2xl object-cover shadow-2xl"
            sizes="200px"
          />
        </div>
      </motion.div>
    </section>
  );
}
