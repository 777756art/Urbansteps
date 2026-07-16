import Image from "next/image";
import { getDiscount } from "@/lib/pricing";
import type { OrderItemWithProduct } from "@/types";

export function OrderItemsCard({ items }: { items: OrderItemWithProduct[] }) {
  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-brand-black">Order Summary</h2>

      <div className="flex flex-col divide-y divide-neutral-100">
        {items.map((item) => {
          const image = item.products?.product_images[0]?.image_url;
          const compareAt = item.products?.compare_at_price ?? null;
          const { onSale, discountPct } = getDiscount(Number(item.unit_price), compareAt);
          const lineTotal = Number(item.unit_price) * item.quantity;

          return (
            <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
              <div className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-gray">
                {image && (
                  <Image
                    src={image}
                    alt={item.product_name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-center gap-1 text-sm">
                <p className="font-medium text-brand-black">{item.product_name}</p>
                <div className="flex flex-wrap gap-x-3 text-xs text-neutral-500">
                  {item.products?.sku && <span>SKU: {item.products.sku}</span>}
                  {item.size && <span>Size: {item.size}</span>}
                  <span>Qty: {item.quantity}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-medium text-brand-black">
                    ₹{Number(item.unit_price).toFixed(2)}
                  </span>
                  {onSale && (
                    <span className="text-xs text-neutral-400 line-through">
                      ₹{Number(compareAt).toFixed(2)}
                    </span>
                  )}
                  {onSale && (
                    <span className="rounded-full bg-[#2E7D5B]/10 px-2 py-0.5 text-[11px] font-medium text-[#2E7D5B]">
                      -{discountPct}%
                    </span>
                  )}
                </div>
              </div>

              <p className="shrink-0 self-center text-sm font-semibold text-brand-black">
                ₹{lineTotal.toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
