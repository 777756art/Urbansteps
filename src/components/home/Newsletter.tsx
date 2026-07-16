"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-6 rounded-[20px] px-6 py-12 text-center shadow-[0_20px_60px_rgba(75,46,31,0.2)] sm:px-12 md:flex-row md:justify-between md:text-left"
        style={{ background: "linear-gradient(135deg, #7A5230 0%, #4B2E1F 100%)" }}
      >
        <div>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Join Urban Steps
          </h3>
          <p className="mt-2 max-w-md text-sm text-white/70">
            Get exclusive offers and new collection updates.
          </p>
        </div>

        {submitted ? (
          <p className="rounded-full bg-white/15 px-6 py-3 text-sm font-medium text-white">
            Thanks for subscribing!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md items-center gap-2 rounded-full bg-white p-1.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full min-w-0 border-none bg-transparent px-4 py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#7A5230] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5E3D2B]"
            >
              Subscribe
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
