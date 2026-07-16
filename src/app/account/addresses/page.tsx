import { createClient } from "@/lib/supabase/server";
import { AddressList } from "@/components/AddressList";
import { addAddress } from "./actions";
import type { Address } from "@/types";

export default async function AddressesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: addresses } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", user!.id)
    .order("is_default", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Addresses</h1>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <AddressList addresses={(addresses as Address[] | null) ?? []} />

      <form
        action={addAddress}
        className="flex flex-col gap-3 rounded-md border border-neutral-200 p-4"
      >
        <p className="text-sm font-medium">Add a new address</p>
        <input
          name="full_name"
          required
          placeholder="Full name"
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
        />
        <input
          name="phone"
          required
          placeholder="Phone"
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
        />
        <input
          name="address_line1"
          required
          placeholder="Address line 1"
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
        />
        <input
          name="address_line2"
          placeholder="Address line 2 (optional)"
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            name="city"
            required
            placeholder="City"
            className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
          />
          <input
            name="state"
            required
            placeholder="State"
            className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <input
          name="postal_code"
          required
          placeholder="Postal code"
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-700"
        >
          Save address
        </button>
      </form>
    </div>
  );
}
