import Link from "next/link";

export function OrderSummary({
  totalItems,
  subtotal,
  discount,
  checkoutHref = "/checkout",
  checkoutLabel = "Checkout",
  disabled = false,
  disabledLabel = "Select a Product",
}: {
  totalItems: number;
  subtotal: number;
  discount: number;
  checkoutHref?: string;
  checkoutLabel?: string;
  disabled?: boolean;
  disabledLabel?: string;
}) {
  const total = subtotal;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-base font-semibold text-brand-black">Order Summary</h2>

      <div className="mt-4 flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between text-neutral-600">
          <span>Selected Items</span>
          <span className="font-medium text-brand-black">{totalItems}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="font-medium text-brand-black">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Shipping</span>
          <span className="font-medium text-green-600">{subtotal > 0 ? "Free" : "—"}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Discount</span>
          <span className="font-medium text-green-600">
            {discount > 0 ? `- ₹${discount.toFixed(2)}` : "₹0.00"}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
        <span className="text-sm font-semibold text-brand-black">Total Amount</span>
        <span className="text-lg font-semibold text-brand-black">₹{total.toFixed(2)}</span>
      </div>

      {disabled ? (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="mt-6 flex w-full cursor-not-allowed items-center justify-center rounded-full bg-neutral-300 py-3.5 text-sm font-medium text-white opacity-50"
        >
          {disabledLabel}
        </button>
      ) : (
        <Link
          href={checkoutHref}
          className="mt-6 flex w-full items-center justify-center rounded-full bg-[#6B4226] py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#4B2E1F] cursor-pointer"
        >
          {checkoutLabel}
        </Link>
      )}
    </div>
  );
}
