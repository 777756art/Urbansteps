import { Clock } from "lucide-react";
import type { OrderStatus } from "@/types/database";

export function DeliveryTimelineCard({
  createdAt,
  status,
}: {
  createdAt: string;
  status: OrderStatus;
}) {
  const estimated = new Date(createdAt);
  estimated.setDate(estimated.getDate() + 6);

  const label =
    status === "delivered"
      ? "Delivered"
      : status === "cancelled"
        ? "Cancelled"
        : "Estimated Delivery";

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-brand-black">
        <Clock size={17} className="text-[#6B4226]" />
        Delivery Timeline
      </h2>

      <div className="flex items-center justify-between text-sm">
        <span className="text-neutral-600">{label}</span>
        <span className="font-medium text-brand-black">
          {status === "cancelled"
            ? "—"
            : estimated.toLocaleDateString("en-IN", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
        </span>
      </div>

      {status !== "cancelled" && status !== "delivered" && (
        <p className="mt-2 text-xs text-neutral-400">
          Estimate based on standard delivery — you&apos;ll get the exact date once it ships.
        </p>
      )}
    </div>
  );
}
