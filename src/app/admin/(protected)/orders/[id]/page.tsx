import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OrderDetail } from "@/components/OrderDetail";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import type { Order, OrderItem } from "@/types";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: order } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single();

  if (!order) {
    notFound();
  }

  const { data: items } = await supabase
    .from("order_items")
    .select("*")
    .eq("order_id", order.id);

  const typedOrder = order as Order;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <OrderStatusForm orderId={typedOrder.id} currentStatus={typedOrder.status} />
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <OrderDetail order={typedOrder} items={(items as OrderItem[]) ?? []} />
      </div>
    </div>
  );
}
