"use client";

import { useState, type ButtonHTMLAttributes, type MouseEvent } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

type Variant = "primary" | "secondary" | "outline";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-brand-black text-white hover:bg-brand-blue",
  secondary: "bg-brand-blue text-white hover:bg-brand-blue-dark",
  outline: "border border-brand-black text-brand-black hover:bg-brand-gray",
};

export function RippleButton({
  variant = "primary",
  className = "",
  children,
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple: Ripple = {
      id: Date.now(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    };
    setRipples((current) => [...current, ripple]);
    window.setTimeout(() => {
      setRipples((current) => current.filter((r) => r.id !== ripple.id));
    }, 700);
    onClick?.(e);
  }

  return (
    <button
      onClick={handleClick}
      className={`relative isolate inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-7 text-sm font-medium tracking-wide shadow-[0_10px_30px_rgba(75,46,31,0.12)] transition-all duration-300 active:scale-95 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="animate-ripple pointer-events-none absolute rounded-full bg-white/40"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </button>
  );
}
