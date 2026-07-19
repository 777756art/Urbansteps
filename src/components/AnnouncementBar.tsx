import { Gift, Lock, RotateCcw, Star, Truck } from "lucide-react";

const ITEMS = [
  { icon: Truck, label: "Free Shipping on Orders Above ₹999" },
  { icon: Gift, label: "Flat 20% OFF on Selected Products" },
  { icon: Star, label: "Premium Leather Collection" },
  { icon: Lock, label: "Secure Payments" },
  { icon: RotateCcw, label: "Easy 7-Day Returns" },
];

export function AnnouncementBar() {
  return (
    <div
      className="marquee-pause-wrap h-10 overflow-hidden border-b border-white/15 shadow-[0_2px_10px_rgba(0,0,0,0.08)] sm:h-11"
      style={{ background: "linear-gradient(90deg, #6B4226 0%, #A67C52 100%)" }}
    >
      <div className="flex h-full w-max animate-marquee items-center whitespace-nowrap">
        {[...ITEMS, ...ITEMS, ...ITEMS].map(({ icon: Icon, label }, i) => (
          <span
            key={i}
            className="mx-6 flex items-center gap-2 text-[13px] font-semibold text-white sm:text-[15px]"
            style={{ letterSpacing: "0.5px" }}
          >
            <Icon size={15} className="shrink-0" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
