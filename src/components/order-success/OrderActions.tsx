"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Copy,
  Printer,
  RotateCcw,
  Share2,
  XCircle,
} from "lucide-react";
import { cancelOrder, reorderItems } from "@/app/order/[orderNumber]/actions";
import type { OrderStatus } from "@/types/database";

export function OrderActions({
  orderId,
  orderNumber,
  status,
  total,
}: {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  total: number;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleCopy() {
    await navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Order ${orderNumber}`, url });
      } catch {
        // user cancelled the share sheet — no action needed
      }
    } else {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied to clipboard.");
      setTimeout(() => setMessage(null), 2500);
    }
  }

  function handlePrint() {
    window.print();
  }

  function handleReorder() {
    startTransition(async () => {
      const result = await reorderItems(orderId);
      if (result.error) {
        setMessage(result.error);
      } else {
        setMessage("Items added to your cart.");
        router.push("/cart");
      }
    });
  }

  function handleCancel() {
    if (!window.confirm("Cancel this order? This can't be undone.")) return;
    startTransition(async () => {
      const result = await cancelOrder(orderId);
      setMessage(result.error ? result.error : "Order cancelled.");
      router.refresh();
    });
  }

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm print:hidden">
      <h2 className="mb-4 text-base font-semibold text-brand-black">Manage Your Order</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Link
          href="/shop"
          className="flex items-center justify-center rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account/orders"
          className="flex items-center justify-center rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          View Orders
        </Link>
        <Link
          href="/contact"
          className="flex items-center justify-center rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          Need Help
        </Link>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy Order ID"}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          <Printer size={14} />
          Print / Download
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-brand-black"
        >
          <Share2 size={14} />
          Share Order
        </button>

        <button
          type="button"
          onClick={handleReorder}
          disabled={isPending}
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#6B4226] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#4B2E1F] disabled:opacity-50"
        >
          <RotateCcw size={14} />
          Reorder
        </button>
        {status === "pending" && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={isPending}
            className="flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-4 py-2.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
          >
            <XCircle size={14} />
            Cancel Order
          </button>
        )}
      </div>

      {message && <p className="mt-3 text-xs text-neutral-500">{message}</p>}

      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-neutral-200 bg-white p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden print:hidden">
        <Link
          href="/shop"
          className="flex flex-1 items-center justify-center rounded-full border border-neutral-200 py-3 text-sm font-medium text-neutral-700"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account/orders"
          className="flex flex-1 items-center justify-center rounded-full bg-[#6B4226] py-3 text-sm font-medium text-white"
        >
          Track Order · ₹{total.toFixed(2)}
        </Link>
      </div>
    </div>
  );
}
