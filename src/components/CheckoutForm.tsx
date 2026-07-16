"use client";

import { useState } from "react";
import { Smartphone, Truck, Check } from "lucide-react";
import type { Address } from "@/types";
import { placeOrder } from "@/app/checkout/actions";

export function CheckoutForm({
  addresses,
  userEmail,
  cartItemIds,
}: {
  addresses: Address[];
  userEmail: string;
  cartItemIds: string[];
}) {
  const defaultAddress = addresses.find((a) => a.is_default) ?? addresses[0];
  const [selected, setSelected] = useState<string>(
    defaultAddress ? defaultAddress.id : "new"
  );
  const selectedAddress = addresses.find((a) => a.id === selected);

  return (
    <form action={placeOrder} className="flex flex-col gap-8">
      <div>
        <h2 className="mb-4 text-base font-semibold text-brand-black">Customer Information</h2>

        {addresses.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {addresses.map((address) => (
              <button
                key={address.id}
                type="button"
                onClick={() => setSelected(address.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  selected === address.id
                    ? "border-brand-black bg-brand-black text-white"
                    : "border-neutral-300 text-neutral-600 hover:border-brand-black"
                }`}
              >
                {address.full_name} — {address.city}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelected("new")}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                selected === "new"
                  ? "border-brand-black bg-brand-black text-white"
                  : "border-neutral-300 text-neutral-600 hover:border-brand-black"
              }`}
            >
              + New Address
            </button>
          </div>
        )}

        <input type="hidden" name="addressId" value={selected} />
        <input type="hidden" name="cart_item_ids" value={cartItemIds.join(",")} />

        <div className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm sm:col-span-2">
            Email
            <input
              disabled
              value={userEmail}
              className="rounded-xl border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-500"
            />
          </label>

          {selected === "new" ? (
            <>
              <label className="flex flex-col gap-1 text-sm">
                Full Name
                <input
                  name="full_name"
                  required
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm">
                Mobile Number
                <input
                  name="phone"
                  required
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm sm:col-span-2">
                Address
                <input
                  name="address_line1"
                  required
                  placeholder="Address line 1"
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
                <input
                  name="address_line2"
                  placeholder="Address line 2 (optional)"
                  className="mt-2 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm">
                City
                <input
                  name="city"
                  required
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm">
                State
                <input
                  name="state"
                  required
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm">
                Pincode
                <input
                  name="postal_code"
                  required
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>
            </>
          ) : (
            selectedAddress && (
              <div className="flex flex-col gap-1 text-sm text-neutral-600 sm:col-span-2">
                <p className="font-medium text-brand-black">{selectedAddress.full_name}</p>
                <p>{selectedAddress.phone}</p>
                <p>
                  {selectedAddress.address_line1}
                  {selectedAddress.address_line2 ? `, ${selectedAddress.address_line2}` : ""}
                </p>
                <p>
                  {selectedAddress.city}, {selectedAddress.state} {selectedAddress.postal_code}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-base font-semibold text-brand-black">Payment Method</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-brand-black bg-white p-4 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <Truck size={18} />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-brand-black">Cash on Delivery</p>
              <p className="text-xs text-neutral-500">Pay when your order arrives</p>
            </div>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-black text-white">
              <Check size={12} />
            </span>
          </div>

          <div className="flex cursor-not-allowed items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 opacity-50 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
              <Smartphone size={18} />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-brand-black">UPI</p>
              <p className="text-xs text-neutral-500">Pay via UPI app</p>
            </div>
            <span className="rounded-full bg-neutral-100 px-2 py-1 text-[10px] font-semibold text-neutral-500">
              Coming Soon
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-brand-black py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-blue"
      >
        Place Order
      </button>
    </form>
  );
}
