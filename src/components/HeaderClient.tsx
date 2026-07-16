"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, LogOut } from "lucide-react";
import { SearchBox } from "./SearchBox";
import { ProfileDropdown } from "./ProfileDropdown";
import { createClient } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop/leather-shoes", label: "Categories" },
  { href: "/contact", label: "Contact" },
];

function isNavLinkActive(href: string, pathname: string) {
  if (href === "/shop/leather-shoes") return pathname.startsWith("/shop/");
  return pathname === href;
}

export function HeaderClient({
  isLoggedIn,
  isAdmin,
  cartCount,
  userName,
  userEmail,
}: {
  isLoggedIn: boolean;
  isAdmin: boolean;
  cartCount: number;
  userName: string;
  userEmail: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-neutral-200 bg-white/85 backdrop-blur-md shadow-sm"
          : "border-transparent bg-white"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-brand-black">
          URBAN <span className="text-brand-blue">STEPS</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-700 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isNavLinkActive(link.href, pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-brand-blue after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-brand-blue after:transition-all after:duration-300 ${
                  active ? "text-brand-blue after:w-full" : "after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <SearchBox />

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-full p-2 text-neutral-700 transition-colors hover:bg-brand-gray hover:text-brand-blue"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-blue text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isLoggedIn ? (
            <div className="hidden sm:flex">
              <ProfileDropdown userName={userName} userEmail={userEmail} isAdmin={isAdmin} />
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-brand-blue"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-brand-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full p-2 text-neutral-700 hover:bg-brand-gray lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-neutral-200 bg-white lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 text-sm font-medium text-neutral-700">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-2 py-2.5 hover:bg-brand-gray hover:text-brand-blue ${
                    isNavLinkActive(link.href, pathname) ? "text-brand-blue" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {isLoggedIn ? (
                <>
                  <div className="mt-2 border-t border-neutral-200 pt-3">
                    <p className="px-2 text-sm font-semibold text-brand-black">{userName}</p>
                    <p className="px-2 text-xs text-neutral-500">{userEmail}</p>
                  </div>
                  <Link href="/account/orders" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-2.5 hover:bg-brand-gray">
                    My Orders
                  </Link>
                  <Link href="/wishlist" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-2.5 hover:bg-brand-gray">
                    Wishlist
                  </Link>
                  <Link href="/account/addresses" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-2.5 hover:bg-brand-gray">
                    Saved Addresses
                  </Link>
                  <Link href="/account/password" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-2.5 hover:bg-brand-gray">
                    Settings
                  </Link>
                  {isAdmin && (
                    <Link href="/admin" onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-2.5 hover:bg-brand-gray">
                      Admin Panel
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-md px-2 py-2.5 text-left text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="mt-2 flex items-center gap-3 border-t border-neutral-200 pt-3">
                  <Link href="/login" className="px-2 py-1">
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-full bg-brand-black px-4 py-1.5 text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
