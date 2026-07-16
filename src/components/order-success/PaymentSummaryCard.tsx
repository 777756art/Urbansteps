import type { OrderStatus } from "@/types/database";

export function PaymentSummaryCard({
  subtotal,
  discount,
  total,
  status,
}: {
  subtotal: number;
  discount: number;
  total: number;
  status: OrderStatus;
}) {
  const paymentStatus =
    status === "delivered" ? "Paid" : status === "cancelled" ? "Cancelled" : "Pending (COD)";

  const badgeClass =
    status === "delivered"
      ? "bg-[#2E7D5B]/10 text-[#2E7D5B]"
      : status === "cancelled"
        ? "bg-red-100 text-red-700"
        : "bg-amber-100 text-amber-700";

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-brand-black">Payment Summary</h2>

      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="font-medium text-brand-black">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Discount</span>
          <span className="font-medium text-[#2E7D5B]">
            {discount > 0 ? `- ₹${discount.toFixed(2)}` : "₹0.00"}
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Shipping</span>
          <span className="font-medium text-[#2E7D5B]">Free</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
        <span className="text-sm font-semibold text-brand-black">Grand Total</span>
        <span className="text-lg font-semibold text-brand-black">₹{total.toFixed(2)}</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4 text-sm">
        <span className="text-neutral-600">Payment Method</span>
        <span className="font-medium text-brand-black">Cash on Delivery</span>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-neutral-600">Payment Status</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass}`}>
          {paymentStatus}
        </span>
      </div>
    </div>
  );
}
