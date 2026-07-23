import Link from "next/link";
import { Wallet, CheckCircle2, Clock, XCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { AdminOrder } from "@/types";
import { PaymentStatusBadge, derivePaymentStatus, type PaymentStatus } from "@/components/ui/StatusBadge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

const STATUS_FILTERS: PaymentStatus[] = ["paid", "pending", "cancelled"];

function SummaryCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number }>;
  tone: "black" | "green" | "amber" | "red";
}) {
  const gradients = {
    black: "from-brand-black to-[#2E1B10]",
    green: "from-emerald-500 to-emerald-700",
    amber: "from-amber-500 to-amber-700",
    red: "from-red-500 to-red-700",
  };
  return (
    <Card className="col-span-12 p-5 sm:col-span-6 lg:col-span-3">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${gradients[tone]}`}>
        <Icon size={19} />
      </div>
      <p className="text-sm font-medium text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-brand-black">{value}</p>
    </Card>
  );
}

export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const validStatus = STATUS_FILTERS.find((s) => s === status);
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*, profiles(full_name, email)")
    .order("created_at", { ascending: false });

  const all = (orders as AdminOrder[] | null) ?? [];
  const withPaymentStatus = all.map((order) => ({
    order,
    paymentStatus: derivePaymentStatus(order.status),
  }));

  const totalRevenue = withPaymentStatus
    .filter((r) => r.paymentStatus === "paid")
    .reduce((sum, r) => sum + Number(r.order.total_amount), 0);
  const successfulCount = withPaymentStatus.filter((r) => r.paymentStatus === "paid").length;
  const pendingCount = withPaymentStatus.filter((r) => r.paymentStatus === "pending").length;
  const cancelledCount = withPaymentStatus.filter((r) => r.paymentStatus === "cancelled").length;

  const list = validStatus
    ? withPaymentStatus.filter((r) => r.paymentStatus === validStatus)
    : withPaymentStatus;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payments"
        subtitle="Every order is Cash on Delivery today, so payment status is derived from order status (delivered = paid, cancelled = cancelled, anything else = pending) rather than a separate payment gateway record."
      />

      <div className="grid grid-cols-12 gap-4">
        <SummaryCard label="Total Revenue" value={`₹${totalRevenue.toFixed(2)}`} icon={Wallet} tone="black" />
        <SummaryCard label="Successful Payments" value={String(successfulCount)} icon={CheckCircle2} tone="green" />
        <SummaryCard label="Pending Payments" value={String(pendingCount)} icon={Clock} tone="amber" />
        <SummaryCard label="Cancelled Payments" value={String(cancelledCount)} icon={XCircle} tone="red" />
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <Link
          href="/admin/payments"
          className={`rounded-full px-3 py-1.5 ${!status ? "bg-brand-black text-white" : "bg-white text-neutral-600 shadow-sm"}`}
        >
          All
        </Link>
        {STATUS_FILTERS.map((s) => (
          <Link
            key={s}
            href={`/admin/payments?status=${s}`}
            className={`rounded-full px-3 py-1.5 capitalize ${status === s ? "bg-brand-black text-white" : "bg-white text-neutral-600 shadow-sm"}`}
          >
            {s}
          </Link>
        ))}
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-medium">Transaction</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Method</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map(({ order, paymentStatus }) => (
              <tr key={order.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                <td className="px-4 py-3 font-medium text-neutral-800">{order.order_number}</td>
                <td className="px-4 py-3 text-neutral-600">
                  {order.profiles?.full_name || order.profiles?.email || "—"}
                </td>
                <td className="px-4 py-3 uppercase text-neutral-600">{order.payment_method}</td>
                <td className="px-4 py-3 text-neutral-800">₹{Number(order.total_amount).toFixed(2)}</td>
                <td className="px-4 py-3 whitespace-nowrap text-neutral-500">
                  {new Date(order.created_at).toLocaleDateString("en-IN")}
                </td>
                <td className="px-4 py-3">
                  <PaymentStatusBadge status={paymentStatus} />
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${order.id}`} className="text-brand-blue hover:underline">
                    View order
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-neutral-500">No payments found.</p>
        )}
      </Card>
    </div>
  );
}
