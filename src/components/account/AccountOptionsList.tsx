"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, MapPin, Heart, KeyRound, LogOut, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const OPTIONS = [
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/account/addresses", label: "Saved Address", icon: MapPin },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/password", label: "Change Password", icon: KeyRound },
];

export function AccountOptionsList() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="divide-y divide-neutral-100 rounded-2xl bg-white shadow-sm">
      {OPTIONS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-neutral-50"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-brand-black">
            <Icon size={18} className="text-neutral-500" />
            {label}
          </span>
          <ChevronRight size={16} className="text-neutral-400" />
        </Link>
      ))}

      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-neutral-50"
      >
        <span className="flex items-center gap-3 text-sm font-medium text-red-600">
          <LogOut size={18} />
          Logout
        </span>
      </button>
    </div>
  );
}
