"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  Users,
  Star,
  Settings,
  User,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/payments", label: "Payments", icon: Wallet },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/profile", label: "Profile", icon: User },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(href + "/");
}

function SidebarLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex h-full select-none flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 px-5 py-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] ring-1 ring-white/10">
            <ShieldCheck size={19} />
          </span>
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">
              Urban Steps
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-blue/70">
              Admin Panel
            </p>
          </div>
        </div>

        <div className="mx-5 mb-4 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent" />

        <nav className="flex flex-col gap-1 px-3">
          {NAV_ITEMS.map(({ href, label, icon: Icon }, i) => {
            const active = isActive(pathname, href);
            return (
              <motion.div
                key={href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.03, ease: "easeOut" }}
              >
                <Link
                  href={href}
                  onClick={onNavigate}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active ? "text-white" : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-blue to-brand-blue-dark shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 scale-95 rounded-xl bg-white/[0.06] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100" />
                  )}
                  <span
                    className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      active ? "bg-white/15" : "bg-white/5 group-hover:bg-white/10"
                    }`}
                  >
                    <Icon size={15} />
                  </span>
                  <span className="relative">{label}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>

      <div className="px-3 pb-6">
        <div className="mx-2 mb-3 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5">
            <LogOut size={15} />
          </span>
          Logout
        </button>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-white/10 bg-gradient-to-b from-brand-black to-[#3A2216] lg:block">
        <SidebarLinks />
      </aside>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-lg lg:hidden"
      >
        <Menu size={18} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-gradient-to-b from-brand-black to-[#3A2216]">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
            <SidebarLinks onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
