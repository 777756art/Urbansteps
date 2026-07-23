import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import type { Order, Profile } from "@/types";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: customer } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (!customer) {
    notFound();
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", id)
    .order("created_at", { ascending: false });

  const typedCustomer = customer as Profile;
  const list = (orders as Order[] | null) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Customer Details</h1>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 rounded-2xl bg-white p-6 shadow-sm sm:col-span-6 lg:col-span-4">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-black text-lg font-semibold text-white">
            {(typedCustomer.full_name || typedCustomer.email || "?")[0]?.toUpperCase()}
          </div>
          <p className="text-lg font-medium text-brand-black">{typedCustomer.full_name || "—"}</p>
          <p className="text-sm text-neutral-500">{typedCustomer.email || "—"}</p>
          <p className="mt-3 text-sm text-neutral-600">Phone: {typedCustomer.phone || "—"}</p>
          <p className="mt-1 text-sm text-neutral-600">
            Joined: {new Date(typedCustomer.created_at).toLocaleDateString("en-IN")}
          </p>
        </div>

        <div className="col-span-12 rounded-2xl bg-white p-5 shadow-sm sm:col-span-6 lg:col-span-8">
          <h2 className="mb-4 text-lg font-medium text-brand-black">Order History</h2>
          <div className="flex flex-col divide-y divide-neutral-100">
            {list.map((order) => (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="flex items-center justify-between py-3 text-sm hover:bg-neutral-50"
              >
                <div>
                  <p className="font-medium text-brand-black">{order.order_number}</p>
                  <p className="text-neutral-500">{new Date(order.created_at).toLocaleDateString("en-IN")}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <p className="font-medium text-brand-black">₹{Number(order.total_amount).toFixed(2)}</p>
                  <OrderStatusBadge status={order.status} />
                </div>
              </Link>
            ))}
            {list.length === 0 && (
              <p className="py-6 text-center text-sm text-neutral-500">No orders placed yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
