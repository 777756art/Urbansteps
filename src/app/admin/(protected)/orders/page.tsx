import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { AdminOrder } from "@/types";
import type { OrderStatus } from "@/types/database";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; from?: string; to?: string }>;
}) {
  const { status, q, from, to } = await searchParams;
  const validStatus = STATUSES.find((s) => s === status);
  const supabase = await createClient();

  let query = supabase
    .from("orders")
    .select("*, profiles(full_name, email)")
    .order("created_at", { ascending: false });
  if (validStatus) query = query.eq("status", validStatus);
  if (from) query = query.gte("created_at", from);
  if (to) query = query.lte("created_at", `${to}T23:59:59`);

  const { data: orders } = await query;
  let list = (orders as AdminOrder[] | null) ?? [];

  if (q) {
    const needle = q.trim().toLowerCase();
    list = list.filter(
      (order) =>
        order.order_number.toLowerCase().includes(needle) ||
        order.profiles?.full_name?.toLowerCase().includes(needle) ||
        order.profiles?.email?.toLowerCase().includes(needle)
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Orders" subtitle={`${list.length} order${list.length === 1 ? "" : "s"}`} />

      <div className="flex flex-wrap gap-2 text-sm">
        <Link
          href="/admin/orders"
          className={`rounded-full px-3 py-1.5 ${!status ? "bg-brand-black text-white" : "bg-white text-neutral-600 shadow-sm"}`}
        >
          All
        </Link>
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/orders?status=${s}`}
            className={`rounded-full px-3 py-1.5 capitalize ${status === s ? "bg-brand-black text-white" : "bg-white text-neutral-600 shadow-sm"}`}
          >
            {s}
          </Link>
        ))}
      </div>

      <form className="flex flex-wrap items-center gap-2" action="/admin/orders">
        {validStatus && <input type="hidden" name="status" value={validStatus} />}
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Search order #, customer name or email…"
          className="min-w-[220px] flex-1 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm outline-none focus:border-brand-blue"
        />
        <input
          type="date"
          name="from"
          defaultValue={from ?? ""}
          className="rounded-full border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 outline-none focus:border-brand-blue"
        />
        <input
          type="date"
          name="to"
          defaultValue={to ?? ""}
          className="rounded-full border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 outline-none focus:border-brand-blue"
        />
        <button
          type="submit"
          className="rounded-full bg-brand-black px-4 py-2 text-sm font-medium text-white hover:bg-brand-blue"
        >
          Filter
        </button>
        {(q || from || to) && (
          <Link
            href={validStatus ? `/admin/orders?status=${validStatus}` : "/admin/orders"}
            className="text-sm text-neutral-500 hover:text-brand-blue hover:underline"
          >
            Clear
          </Link>
        )}
      </form>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((order) => (
              <tr key={order.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                <td className="px-4 py-3 font-medium text-neutral-800">{order.order_number}</td>
                <td className="px-4 py-3 text-neutral-600">
                  {order.profiles?.full_name || order.profiles?.email || "—"}
                </td>
                <td className="px-4 py-3 text-neutral-800">₹{Number(order.total_amount).toFixed(2)}</td>
                <td className="px-4 py-3 uppercase text-neutral-600">{order.payment_method}</td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-neutral-500">
                  {new Date(order.created_at).toLocaleDateString("en-IN")}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${order.id}`} className="text-brand-blue hover:underline">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-neutral-500">No orders found.</p>
        )}
      </Card>
    </div>
  );
}
