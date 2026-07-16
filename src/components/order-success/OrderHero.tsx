"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Package, Truck, XCircle } from "lucide-react";
import { ConfettiBurst } from "./ConfettiBurst";
import type { OrderStatus } from "@/types/database";

const STATUS_META: Record<
  OrderStatus,
  { label: string; icon: typeof Package; className: string }
> = {
  pending: { label: "Preparing", icon: Package, className: "bg-amber-100 text-amber-700" },
  confirmed: { label: "Preparing", icon: Package, className: "bg-amber-100 text-amber-700" },
  shipped: { label: "Shipped", icon: Truck, className: "bg-blue-100 text-blue-700" },
  delivered: {
    label: "Delivered",
    icon: CheckCircle2,
    className: "bg-[#2E7D5B]/10 text-[#2E7D5B]",
  },
  cancelled: { label: "Cancelled", icon: XCircle, className: "bg-red-100 text-red-700" },
};

export function OrderHero({
  orderNumber,
  createdAt,
  paymentMethod,
  status,
}: {
  orderNumber: string;
  createdAt: string;
  paymentMethod: string;
  status: OrderStatus;
}) {
  const cancelled = status === "cancelled";
  const meta = STATUS_META[status];
  const StatusIcon = meta.icon;

  return (
    <div className="flex flex-col items-center text-center">
      {!cancelled && <ConfettiBurst />}

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full"
        style={{
          background: cancelled
            ? "radial-gradient(circle, #FCA5A5, #EF4444)"
            : "radial-gradient(circle, #7A5230, #2E7D5B)",
        }}
      >
        {cancelled ? (
          <XCircle size={40} className="text-white" />
        ) : (
          <CheckCircle2 size={40} className="text-white" />
        )}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-5 text-3xl font-bold text-brand-black sm:text-4xl"
      >
        {cancelled ? "Order Cancelled" : "Order Confirmed!"}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-2 max-w-md text-sm text-neutral-500"
      >
        {cancelled
          ? "This order has been cancelled. Reach out if this wasn't you."
          : "Thank you for shopping with Urban Steps. We've received your order and are preparing it for shipment."}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-4 rounded-[20px] bg-white p-6 shadow-sm sm:grid-cols-4"
      >
        <div>
          <p className="text-xs text-neutral-400">Order ID</p>
          <p className="mt-1 text-sm font-semibold text-brand-black">{orderNumber}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-400">Order Date</p>
          <p className="mt-1 text-sm font-semibold text-brand-black">
            {new Date(createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-400">Payment</p>
          <p className="mt-1 text-sm font-semibold text-brand-black">{paymentMethod}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-400">Status</p>
          <span
            className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${meta.className}`}
          >
            <StatusIcon size={12} />
            {meta.label}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
