import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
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
      <h1 className="text-2xl font-semibold">Order history</h1>

      {list.length === 0 ? (
        <p className="text-neutral-600">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="flex flex-col divide-y divide-neutral-200 rounded-md border border-neutral-200">
          {list.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.order_number}`}
              className="flex items-center justify-between p-4 text-sm hover:bg-neutral-50"
            >
              <div>
                <p className="font-medium">{order.order_number}</p>
                <p className="text-neutral-600">
                  {new Date(order.created_at).toLocaleDateString("en-IN")} · {order.status}
                </p>
              </div>
              <p>₹{Number(order.total_amount).toFixed(2)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
