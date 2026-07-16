"use client";

import { useState, useTransition } from "react";
import type { OrderStatus } from "@/types/database";
import { updateOrderStatus } from "@/app/admin/(protected)/orders/actions";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export function OrderStatusForm({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const [status, setStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();

  function handleChange(next: OrderStatus) {
    setStatus(next);
    startTransition(() => {
      updateOrderStatus(orderId, next);
    });
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-brand-black">Status</span>
      <select
        value={status}
        disabled={isPending}
        onChange={(e) => handleChange(e.target.value as OrderStatus)}
        className="rounded-xl border border-neutral-300 px-3 py-1.5 text-sm outline-none focus:border-brand-blue"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
