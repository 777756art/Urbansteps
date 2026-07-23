import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import type { CustomerProfile } from "@/types";

export default async function AdminCustomersPage() {
  const supabase = await createClient();
  const { data: customers } = await supabase
    .from("profiles")
    .select("*, orders(count)")
    .eq("is_admin", false)
    .order("created_at", { ascending: false });

  const list = (customers as CustomerProfile[] | null) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Customers" subtitle={`${list.length} customer${list.length === 1 ? "" : "s"}`} />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-medium">Customer Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Orders</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((customer) => (
              <tr key={customer.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                <td className="px-4 py-3 font-medium text-neutral-800">
                  {customer.full_name || "—"}
                </td>
                <td className="px-4 py-3 text-neutral-600">{customer.email || "—"}</td>
                <td className="px-4 py-3 text-neutral-600">{customer.phone || "—"}</td>
                <td className="px-4 py-3 text-neutral-600">{customer.orders?.[0]?.count ?? 0}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/customers/${customer.id}`} className="text-brand-blue hover:underline">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-neutral-500">No customers yet.</p>
        )}
      </Card>
    </div>
  );
}
