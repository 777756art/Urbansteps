import type { Order, OrderItem } from "@/types";

const STATUS_LABEL: Record<Order["status"], string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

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
      <div>
        <h1 className="text-2xl font-semibold">Order {order.order_number}</h1>
        <p className="text-neutral-600">
          Status: {STATUS_LABEL[order.status]} · Payment: Cash on Delivery
        </p>
        <p className="text-sm text-neutral-500">
          Placed {new Date(order.created_at).toLocaleDateString("en-IN")}
        </p>
      </div>

      <div className="rounded-md border border-neutral-200 p-4">
        <p className="mb-1 text-sm font-medium">Shipping to</p>
        <p className="text-sm text-neutral-600">
          {shipping.full_name} · {shipping.phone}
        </p>
        <p className="text-sm text-neutral-600">
          {shipping.address_line1}
          {shipping.address_line2 ? `, ${shipping.address_line2}` : ""},{" "}
          {shipping.city}, {shipping.state} {shipping.postal_code}
        </p>
      </div>

      <div className="flex flex-col divide-y divide-neutral-200 rounded-md border border-neutral-200">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between p-3 text-sm">
            <div>
              <p className="font-medium">{item.product_name}</p>
              {item.size && <p className="text-neutral-600">Size: {item.size}</p>}
              <p className="text-neutral-600">Qty: {item.quantity}</p>
            </div>
            <p>₹{(Number(item.unit_price) * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <p className="text-right text-lg font-medium">
        Total: ₹{Number(order.total_amount).toFixed(2)}
      </p>
    </div>
  );
}
