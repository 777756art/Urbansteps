import Image from "next/image";
import type { CartItem } from "@/types";

export function CheckoutOrderSummary({
  items,
  subtotal,
}: {
  items: CartItem[];
  subtotal: number;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-base font-semibold text-brand-black">Order Summary</h2>

      <div className="mt-4 flex flex-col gap-4">
        {items.map((item) => {
          const image = item.products.product_images[0]?.image_url;
          return (
            <div key={item.id} className="flex gap-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-brand-gray">
                {image && (
                  <Image src={image} alt={item.products.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-center text-sm">
                <p className="font-medium text-brand-black">{item.products.name}</p>
                <p className="text-xs text-neutral-500">
                  {item.size && `Size: ${item.size} · `}Qty: {item.quantity}
                </p>
              </div>
              <p className="text-sm font-medium text-brand-black">
                ₹{(Number(item.products.price) * item.quantity).toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-neutral-100 pt-4 text-sm">
        <div className="flex items-center justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="font-medium text-brand-black">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Shipping</span>
          <span className="font-medium text-green-600">Free</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
        <span className="text-sm font-semibold text-brand-black">Total Amount</span>
        <span className="text-lg font-semibold text-brand-black">₹{subtotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
