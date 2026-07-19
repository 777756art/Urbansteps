import Link from "next/link";
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./icons/SocialIcons";
import { Newsletter } from "./home/Newsletter";

const SOCIALS = [
  { href: "https://instagram.com", icon: InstagramIcon, label: "Instagram" },
  { href: "https://facebook.com", icon: FacebookIcon, label: "Facebook" },
  { href: "https://twitter.com", icon: TwitterIcon, label: "X (Twitter)" },
  { href: "https://youtube.com", icon: YoutubeIcon, label: "YouTube" },
];

const SHOP_LINKS = [
  { href: "/shop/normal-shoes", label: "Sneakers" },
  { href: "/shop/normal-shoes", label: "Running" },
  { href: "/shop/leather-shoes", label: "Casual" },
  { href: "/shop", label: "New Arrivals" },
];

const SUPPORT_LINKS = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "Help Center" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#3E271C]">
      <div className="py-20">
        <Newsletter />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-10 border-t border-white/[0.08] pb-16 pt-16 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="text-xl font-semibold tracking-tight text-white">
              URBAN <span className="text-[#7A5230]">STEPS</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-[#D7C9BB]">
              Premium footwear crafted for everyday comfort.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Shop</h3>
            <ul className="flex flex-col gap-3 text-sm text-[#E8DDD3]">
              {SHOP_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Support</h3>
            <ul className="flex flex-col gap-3 text-sm text-[#E8DDD3]">
              {SUPPORT_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Follow Us</h3>
            <div className="flex gap-3">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] text-[#E8DDD3] transition-all hover:-translate-y-0.5 hover:border-white hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#D7C9BB] sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Urban Steps</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/cookies" className="transition-colors hover:text-white">
              Cookies
            </Link>
          </div>
          <p>Made with ❤️ by Urban Steps</p>
        </div>
      </div>
    </footer>
  );
}
