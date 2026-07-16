"use client";

import { useTransition } from "react";
import type { Address } from "@/types";
import { deleteAddress, setDefaultAddress } from "@/app/account/addresses/actions";

export function AddressList({ addresses }: { addresses: Address[] }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-3">
      {addresses.map((address) => (
        <div
          key={address.id}
          className="flex items-center justify-between rounded-md border border-neutral-200 p-3 text-sm"
        >
          <div>
            <p className="font-medium">
              {address.full_name} {address.is_default && "(Default)"}
            </p>
            <p className="text-neutral-600">
              {address.address_line1}
              {address.address_line2 ? `, ${address.address_line2}` : ""},{" "}
              {address.city}, {address.state} {address.postal_code}
            </p>
          </div>
          <div className="flex gap-3">
            {!address.is_default && (
              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  startTransition(() => {
                    setDefaultAddress(address.id);
                  })
                }
                className="text-neutral-600 underline"
              >
                Set default
              </button>
            )}
            <button
              type="button"
              disabled={isPending}
              onClick={() =>
                startTransition(() => {
                  deleteAddress(address.id);
                })
              }
              className="text-red-600 underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
