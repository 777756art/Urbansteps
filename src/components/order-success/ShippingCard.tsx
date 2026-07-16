import { MapPin } from "lucide-react";

export function ShippingCard({
  shipping,
  email,
}: {
  shipping: {
    full_name: string;
    phone: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    postal_code: string;
  };
  email: string;
}) {
  return (
    <div className="rounded-[20px] border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold text-brand-black">
          <MapPin size={17} className="text-[#6B4226]" />
          Shipping Address
        </h2>
        <button
          type="button"
          disabled
          title="Address can't be changed after an order is placed"
          className="cursor-not-allowed rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-400"
        >
          Edit Address
        </button>
      </div>

      <div className="flex flex-col gap-1 text-sm text-neutral-600">
        <p className="font-medium text-brand-black">{shipping.full_name}</p>
        <p>{shipping.phone}</p>
        <p>{email}</p>
        <p className="mt-2">
          {shipping.address_line1}
          {shipping.address_line2 ? `, ${shipping.address_line2}` : ""}
        </p>
        <p>
          {shipping.city}, {shipping.state} {shipping.postal_code}
        </p>
      </div>
    </div>
  );
}
