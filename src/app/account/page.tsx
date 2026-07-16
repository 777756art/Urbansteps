import Link from "next/link";
import { MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AccountOptionsList } from "@/components/account/AccountOptionsList";
import type { Address } from "@/types";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone")
    .eq("id", user!.id)
    .single();

  const { count: orderCount } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { data: addresses } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", user!.id)
    .order("is_default", { ascending: false })
    .limit(1);

  const address = (addresses as Address[] | null)?.[0] ?? null;
  const initial = (profile?.full_name || user!.email || "?").charAt(0).toUpperCase();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">My Account</h1>

      {/* Profile card */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-blue text-xl font-semibold text-white">
            {initial}
          </span>
          <div>
            <p className="text-base font-semibold text-brand-black">
              {profile?.full_name || "Add your name"}
            </p>
            <p className="text-sm text-neutral-500">{user!.email}</p>
            <p className="text-sm text-neutral-500">{profile?.phone || "No phone number added"}</p>
          </div>
        </div>

        <Link
          href="/account/profile/edit"
          className="self-start rounded-full border border-neutral-300 px-5 py-2 text-sm font-medium text-brand-black transition-colors hover:border-brand-black sm:self-center"
        >
          Edit Profile
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* My Orders card */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm">
          <div>
            <p className="text-sm text-neutral-500">Total Orders</p>
            <p className="mt-1 text-3xl font-semibold text-brand-black">{orderCount ?? 0}</p>
          </div>
          <Link
            href="/account/orders"
            className="w-fit rounded-full bg-brand-black px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
          >
            View Orders
          </Link>
        </div>

        {/* Saved Address card */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm">
          {address ? (
            <div className="flex items-start gap-2 text-sm text-neutral-600">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-blue" />
              <div>
                <p className="font-medium text-brand-black">{address.full_name}</p>
                <p>
                  {address.address_line1}
                  {address.address_line2 ? `, ${address.address_line2}` : ""}
                </p>
                <p>
                  {address.city}, {address.state} {address.postal_code}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-500">No saved address yet.</p>
          )}
          <Link
            href="/account/addresses"
            className="w-fit rounded-full border border-neutral-300 px-5 py-2 text-sm font-medium text-brand-black transition-colors hover:border-brand-black"
          >
            {address ? "Edit Address" : "Add Address"}
          </Link>
        </div>
      </div>

      <AccountOptionsList />
    </div>
  );
}
