import Link from "next/link";
import { HelpCircle, Mail, MessageCircle, Phone } from "lucide-react";

const SUPPORT_PHONE = "+91 98765 43210";
const SUPPORT_PHONE_TEL = "+919876543210";
const SUPPORT_EMAIL = "support@urbansteps.com";

export function SupportCard() {
  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-brand-black">Need Help?</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <a
          href={`https://wa.me/${SUPPORT_PHONE_TEL.replace("+", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2 rounded-xl border border-neutral-100 p-4 text-center transition-colors hover:border-[#6B4226]"
        >
          <MessageCircle size={20} className="text-[#6B4226]" />
          <span className="text-xs font-medium text-neutral-700">WhatsApp</span>
        </a>
        <a
          href={`tel:${SUPPORT_PHONE_TEL}`}
          className="flex flex-col items-center gap-2 rounded-xl border border-neutral-100 p-4 text-center transition-colors hover:border-[#6B4226]"
        >
          <Phone size={20} className="text-[#6B4226]" />
          <span className="text-xs font-medium text-neutral-700">Call Us</span>
        </a>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="flex flex-col items-center gap-2 rounded-xl border border-neutral-100 p-4 text-center transition-colors hover:border-[#6B4226]"
        >
          <Mail size={20} className="text-[#6B4226]" />
          <span className="text-xs font-medium text-neutral-700">Email</span>
        </a>
        <Link
          href="/faq"
          className="flex flex-col items-center gap-2 rounded-xl border border-neutral-100 p-4 text-center transition-colors hover:border-[#6B4226]"
        >
          <HelpCircle size={20} className="text-[#6B4226]" />
          <span className="text-xs font-medium text-neutral-700">FAQ</span>
        </Link>
      </div>

      <p className="mt-3 text-xs text-neutral-400">
        {SUPPORT_PHONE} · {SUPPORT_EMAIL}
      </p>
    </div>
  );
}
