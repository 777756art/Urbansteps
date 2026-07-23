import type { OrderStatus } from "@/types/database";

export type BadgeTone = "amber" | "blue" | "purple" | "green" | "red" | "neutral";

const TONE_STYLES: Record<BadgeTone, string> = {
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-red-100 text-red-700",
  neutral: "bg-neutral-100 text-neutral-600",
};

export function Badge({ tone, label }: { tone: BadgeTone; label: string }) {
  return (
    <span className={`inline-block select-none rounded-full px-2.5 py-1 text-xs font-medium capitalize ${TONE_STYLES[tone]}`}>
      {label}
    </span>
  );
}

const ORDER_STATUS_TONE: Record<OrderStatus, BadgeTone> = {
  pending: "amber",
  confirmed: "blue",
  shipped: "purple",
  delivered: "green",
  cancelled: "red",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={ORDER_STATUS_TONE[status]} label={status} />;
}

// Payment status is not a stored column today — every order is COD, so it's
// derived the same way order-success/PaymentSummaryCard already does it:
// delivered = paid, cancelled = cancelled, anything else = still pending.
export type PaymentStatus = "paid" | "pending" | "cancelled";

export function derivePaymentStatus(orderStatus: OrderStatus): PaymentStatus {
  if (orderStatus === "delivered") return "paid";
  if (orderStatus === "cancelled") return "cancelled";
  return "pending";
}

const PAYMENT_STATUS_TONE: Record<PaymentStatus, BadgeTone> = {
  paid: "green",
  pending: "amber",
  cancelled: "red",
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge tone={PAYMENT_STATUS_TONE[status]} label={status} />;
}

export function StockBadge({ quantity }: { quantity: number }) {
  return (
    <Badge tone={quantity === 0 ? "red" : "amber"} label={`${quantity} left`} />
  );
}
