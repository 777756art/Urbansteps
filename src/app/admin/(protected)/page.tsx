import Link from "next/link";
import {
  Package,
  ClipboardList,
  Users,
  IndianRupee,
  Plus,
  Tags,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { AdminOrder } from "@/types";

const LOW_STOCK_THRESHOLD = 5;

function SummaryCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number }>;
}) {
  return (
    <div className="col-span-12 rounded-2xl bg-white p-5 shadow-sm sm:col-span-6 lg:col-span-3">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gray text-brand-black">
        <Icon size={18} />
      </div>
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-brand-black">{value}</p>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: productCount },
    { count: orderCount },
    { count: customerCount },
    { data: revenueRows },
    { data: recentOrders },
    { data: lowStock },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_admin", false),
    supabase.from("orders").select("total_amount").neq("status", "cancelled"),
    supabase
      .from("orders")
      .select("*, profiles(full_name, email)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("products")
      .select("*")
      .lte("stock_quantity", LOW_STOCK_THRESHOLD)
      .order("stock_quantity", { ascending: true })
      .limit(5),
  ]);

  const totalRevenue = (revenueRows ?? []).reduce(
    (sum, row) => sum + Number(row.total_amount),
    0
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Dashboard</h1>

      <div className="grid grid-cols-12 gap-4">
        <SummaryCard label="Total Products" value={String(productCount ?? 0)} icon={Package} />
        <SummaryCard label="Total Orders" value={String(orderCount ?? 0)} icon={ClipboardList} />
        <SummaryCard label="Total Customers" value={String(customerCount ?? 0)} icon={Users} />
        <SummaryCard label="Total Revenue" value={`₹${totalRevenue.toFixed(2)}`} icon={IndianRupee} />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 rounded-2xl bg-white p-5 shadow-sm lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium text-brand-black">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-brand-blue hover:underline">
              View all
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-neutral-100">
            {((recentOrders as AdminOrder[] | null) ?? []).map((order) => (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="flex items-center justify-between py-3 text-sm hover:bg-neutral-50"
              >
                <div>
                  <p className="font-medium text-brand-black">{order.order_number}</p>
                  <p className="text-neutral-500">
                    {order.profiles?.full_name || order.profiles?.email || "—"} ·{" "}
                    {new Date(order.created_at).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-brand-black">
                    ₹{Number(order.total_amount).toFixed(2)}
                  </p>
                  <p className="text-neutral-500 capitalize">{order.status}</p>
                </div>
              </Link>
            ))}
            {(recentOrders ?? []).length === 0 && (
              <p className="py-6 text-center text-sm text-neutral-500">No orders yet.</p>
            )}
          </div>
        </div>

        <div className="col-span-12 rounded-2xl bg-white p-5 shadow-sm lg:col-span-4">
          <h2 className="mb-4 text-lg font-medium text-brand-black">Low Stock Products</h2>
          <div className="flex flex-col divide-y divide-neutral-100">
            {(lowStock ?? []).map((product) => (
              <div key={product.id} className="flex items-center justify-between py-3 text-sm">
                <p className="font-medium text-brand-black">{product.name}</p>
                <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                  {product.stock_quantity} left
                </span>
              </div>
            ))}
            {(lowStock ?? []).length === 0 && (
              <p className="py-6 text-center text-sm text-neutral-500">
                All products are well stocked.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <Link
          href="/admin/products/new"
          className="col-span-12 flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm transition-colors hover:bg-brand-gray sm:col-span-4"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-brand-black">
            <Plus size={16} /> Add Product
          </span>
          <ArrowRight size={16} className="text-neutral-400" />
        </Link>
        <Link
          href="/admin/categories"
          className="col-span-12 flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm transition-colors hover:bg-brand-gray sm:col-span-4"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-brand-black">
            <Tags size={16} /> Add Category
          </span>
          <ArrowRight size={16} className="text-neutral-400" />
        </Link>
        <Link
          href="/admin/orders"
          className="col-span-12 flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm transition-colors hover:bg-brand-gray sm:col-span-4"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-brand-black">
            <ClipboardList size={16} /> View Orders
          </span>
          <ArrowRight size={16} className="text-neutral-400" />
        </Link>
      </div>
    </div>
  );
}
