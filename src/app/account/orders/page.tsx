import Link from "next/link";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import type { Order } from "@/types";

export default async function OrderHistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const list = (orders as Order[] | null) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Order History</h1>

      {list.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-10 text-center shadow-sm">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gray text-brand-black">
            <Package size={24} />
          </span>
          <p className="font-medium text-brand-black">No orders yet</p>
          <p className="text-sm text-neutral-500">
            When you place an order, it&apos;ll show up here.
          </p>
          <Link
            href="/shop"
            className="mt-2 flex items-center gap-2 rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
          >
            <ShoppingBag size={16} />
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-neutral-100 rounded-2xl bg-white shadow-sm">
          {list.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.order_number}`}
              className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-neutral-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gray text-brand-black">
                  <Package size={17} />
                </span>
                <div>
                  <p className="font-medium text-brand-black">{order.order_number}</p>
                  <p className="text-sm text-neutral-500">
                    {new Date(order.created_at).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-medium text-brand-black">
                    ₹{Number(order.total_amount).toFixed(2)}
                  </p>
                  <OrderStatusBadge status={order.status} />
                </div>
                <ChevronRight size={16} className="shrink-0 text-neutral-400" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
