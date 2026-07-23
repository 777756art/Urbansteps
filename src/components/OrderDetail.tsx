import Link from "next/link";
import { ArrowLeft, MapPin, Truck, Package } from "lucide-react";
import type { Order, OrderItem } from "@/types";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";

export function OrderDetail({
  order,
  items,
}: {
  order: Order;
  items: OrderItem[];
}) {
  const shipping = order.shipping_address as Record<string, string>;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/account/orders"
        className="flex w-fit items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-brand-blue"
      >
        <ArrowLeft size={15} />
        Back to orders
      </Link>

      <div className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-brand-black">Order {order.order_number}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Placed{" "}
            {new Date(order.created_at).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · Payment: Cash on Delivery
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gray text-brand-black">
            <MapPin size={15} />
          </span>
          <p className="text-sm font-semibold text-brand-black">Shipping to</p>
        </div>
        <p className="text-sm font-medium text-brand-black">
          {shipping.full_name} · {shipping.phone}
        </p>
        <p className="mt-0.5 text-sm text-neutral-600">
          {shipping.address_line1}
          {shipping.address_line2 ? `, ${shipping.address_line2}` : ""},{" "}
          {shipping.city}, {shipping.state} {shipping.postal_code}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gray text-brand-black">
            <Truck size={15} />
          </span>
          <p className="text-sm font-semibold text-brand-black">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="flex flex-col divide-y divide-neutral-100">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gray text-brand-black">
                  <Package size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-brand-black">{item.product_name}</p>
                  <p className="text-sm text-neutral-500">
                    {item.size && <>Size: {item.size} · </>}Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-sm font-medium text-brand-black">
                ₹{(Number(item.unit_price) * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
          <p className="text-sm font-medium text-neutral-500">Total</p>
          <p className="text-lg font-semibold text-brand-black">
            ₹{Number(order.total_amount).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
