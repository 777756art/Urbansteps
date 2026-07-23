import Link from "next/link";
import {
  Package,
  ClipboardList,
  Users,
  Plus,
  Tags,
  ArrowRight,
  Clock,
  Wallet,
  TrendingUp,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { AdminOrder, CustomerProfile } from "@/types";
import { OrderStatusBadge, StockBadge } from "@/components/ui/StatusBadge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sparkline } from "@/components/ui/Sparkline";
import { FadeIn } from "@/components/ui/FadeIn";

const LOW_STOCK_THRESHOLD = 5;

const TONES = {
  blue: "from-brand-blue to-brand-blue-dark",
  amber: "from-amber-500 to-amber-700",
  emerald: "from-emerald-500 to-emerald-700",
  black: "from-brand-black to-[#2E1B10]",
} as const;

function SecondaryCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number }>;
  tone: keyof typeof TONES;
}) {
  return (
    <Card className="col-span-1 flex items-center gap-3 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${TONES[tone]}`}
      >
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-neutral-500">{label}</p>
        <p className="mt-0.5 text-lg font-semibold tracking-tight text-brand-black">{value}</p>
      </div>
    </Card>
  );
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const sevenDaysStart = new Date(todayStart);
  sevenDaysStart.setDate(sevenDaysStart.getDate() - 6);

  const [
    { count: productCount },
    { count: orderCount },
    { count: customerCount },
    { count: pendingOrderCount },
    { data: revenueRows },
    { data: todayOrders },
    { data: last7DaysOrders },
    { data: recentOrders },
    { data: lowStock },
    { data: recentCustomers },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_admin", false),
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase.from("orders").select("total_amount").neq("status", "cancelled"),
    supabase
      .from("orders")
      .select("total_amount")
      .neq("status", "cancelled")
      .gte("created_at", todayStart.toISOString()),
    supabase
      .from("orders")
      .select("total_amount, created_at")
      .neq("status", "cancelled")
      .gte("created_at", sevenDaysStart.toISOString()),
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
    supabase
      .from("profiles")
      .select("*, orders(count)")
      .eq("is_admin", false)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const totalRevenue = (revenueRows ?? []).reduce(
    (sum, row) => sum + Number(row.total_amount),
    0
  );
  const todaysPayments = (todayOrders ?? []).reduce(
    (sum, row) => sum + Number(row.total_amount),
    0
  );

  const dailyTotals = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(sevenDaysStart);
    day.setDate(sevenDaysStart.getDate() + i);
    const dayKey = day.toDateString();
    return (last7DaysOrders ?? [])
      .filter((o) => new Date(o.created_at).toDateString() === dayKey)
      .reduce((sum, o) => sum + Number(o.total_amount), 0);
  });
  const sevenDayTotal = dailyTotals.reduce((sum, v) => sum + v, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        subtitle="Here's what's happening across your store today."
      />

      <FadeIn y={12}>
        <Card className="flex flex-col gap-6 bg-gradient-to-br from-white to-brand-gray/30 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-neutral-500">Total Sales</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight text-brand-black">
              ₹{totalRevenue.toFixed(2)}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-emerald-600">
              <TrendingUp size={15} />
              ₹{sevenDayTotal.toFixed(2)} in the last 7 days
            </p>
          </div>
          <div className="h-16 w-full sm:w-64">
            <Sparkline data={dailyTotals} className="h-full w-full" />
          </div>
        </Card>
      </FadeIn>

      <FadeIn y={12} delay={0.05}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <SecondaryCard label="Total Orders" value={String(orderCount ?? 0)} icon={ClipboardList} tone="amber" />
          <SecondaryCard label="Total Products" value={String(productCount ?? 0)} icon={Package} tone="blue" />
          <SecondaryCard label="Total Customers" value={String(customerCount ?? 0)} icon={Users} tone="emerald" />
          <SecondaryCard label="Pending Orders" value={String(pendingOrderCount ?? 0)} icon={Clock} tone="amber" />
          <SecondaryCard label="Today's Payments" value={`₹${todaysPayments.toFixed(2)}`} icon={Wallet} tone="emerald" />
        </div>
      </FadeIn>

      <FadeIn y={12} delay={0.1}>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm lg:col-span-8">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-brand-black">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="flex items-center gap-1 text-sm font-medium text-brand-blue hover:underline"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-neutral-100">
            {((recentOrders as AdminOrder[] | null) ?? []).map((order) => (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="flex items-center justify-between rounded-lg px-2 py-3.5 text-sm transition-colors hover:bg-brand-gray/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gray text-brand-black">
                    <ClipboardList size={15} />
                  </span>
                  <div>
                    <p className="font-medium text-brand-black">{order.order_number}</p>
                    <p className="text-neutral-500">
                      {order.profiles?.full_name || order.profiles?.email || "—"} ·{" "}
                      {new Date(order.created_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-brand-black">
                    ₹{Number(order.total_amount).toFixed(2)}
                  </p>
                  <OrderStatusBadge status={order.status} />
                </div>
              </Link>
            ))}
            {(recentOrders ?? []).length === 0 && (
              <p className="py-6 text-center text-sm text-neutral-500">No orders yet.</p>
            )}
          </div>
        </div>

        <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold text-brand-black">Low Stock Products</h2>
            <div className="flex flex-col divide-y divide-neutral-100">
              {(lowStock ?? []).map((product) => (
                <div key={product.id} className="flex items-center justify-between py-3.5 text-sm">
                  <p className="font-medium text-brand-black">{product.name}</p>
                  <StockBadge quantity={product.stock_quantity} />
                </div>
              ))}
              {(lowStock ?? []).length === 0 && (
                <p className="py-6 text-center text-sm text-neutral-500">
                  All products are well stocked.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-brand-black">Recent Customers</h2>
              <Link
                href="/admin/customers"
                className="flex items-center gap-1 text-sm font-medium text-brand-blue hover:underline"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="flex flex-col divide-y divide-neutral-100">
              {((recentCustomers as CustomerProfile[] | null) ?? []).map((customer) => (
                <Link
                  key={customer.id}
                  href={`/admin/customers/${customer.id}`}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-3 text-sm transition-colors hover:bg-brand-gray/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gray text-xs font-semibold text-brand-black">
                      {(customer.full_name || customer.email || "?").slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-medium text-brand-black">
                        {customer.full_name || "Unnamed"}
                      </p>
                      <p className="text-neutral-500">{customer.email}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-neutral-500">
                    {customer.orders?.[0]?.count ?? 0} orders
                  </span>
                </Link>
              ))}
              {((recentCustomers as CustomerProfile[] | null) ?? []).length === 0 && (
                <p className="py-6 text-center text-sm text-neutral-500">No customers yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
      </FadeIn>

      <FadeIn y={12} delay={0.15}>
        <div className="grid grid-cols-12 gap-4">
          <QuickAction href="/admin/products/new" label="Add Product" icon={Plus} tone="blue" />
          <QuickAction href="/admin/categories" label="Add Category" icon={Tags} tone="amber" />
          <QuickAction href="/admin/orders" label="View Orders" icon={ClipboardList} tone="emerald" />
        </div>
      </FadeIn>
    </div>
  );
}

function QuickAction({
  href,
  label,
  icon: Icon,
  tone,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  tone: keyof typeof TONES;
}) {
  return (
    <Link
      href={href}
      className="group col-span-12 flex items-center justify-between rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:col-span-4"
    >
      <span className="flex items-center gap-3 text-sm font-medium text-brand-black">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${TONES[tone]}`}
        >
          <Icon size={16} />
        </span>
        {label}
      </span>
      <ArrowRight size={16} className="text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-black" />
    </Link>
  );
}
