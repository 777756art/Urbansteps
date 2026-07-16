import { Check, Package, ShoppingBag, Truck } from "lucide-react";
import type { OrderStatus } from "@/types/database";

const STEPS: { key: OrderStatus; label: string; icon: typeof Check }[] = [
  { key: "pending", label: "Order Placed", icon: ShoppingBag },
  { key: "confirmed", label: "Confirmed", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Check },
];

const ORDER: OrderStatus[] = ["pending", "confirmed", "shipped", "delivered"];

export function OrderProgressTracker({ status }: { status: OrderStatus }) {
  const currentIndex = ORDER.indexOf(status);

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between">
        {STEPS.map((step, i) => {
          const done = i <= currentIndex;
          const Icon = step.icon;
          return (
            <div key={step.key} className="flex flex-1 flex-col items-center text-center">
              <div className="flex w-full items-center">
                <div
                  className={`h-0.5 flex-1 transition-colors duration-500 ${
                    i === 0 ? "opacity-0" : done ? "bg-[#6B4226]" : "bg-neutral-200"
                  }`}
                />
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                    done
                      ? "border-[#6B4226] bg-[#6B4226] text-white"
                      : "border-neutral-200 bg-white text-neutral-300"
                  }`}
                >
                  <Icon size={17} />
                </div>
                <div
                  className={`h-0.5 flex-1 transition-colors duration-500 ${
                    i === STEPS.length - 1
                      ? "opacity-0"
                      : i < currentIndex
                        ? "bg-[#6B4226]"
                        : "bg-neutral-200"
                  }`}
                />
              </div>
              <span
                className={`mt-2 text-xs font-medium ${
                  done ? "text-brand-black" : "text-neutral-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
