"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import type { StoreSettings } from "@/types";
import { updateStoreSettings } from "@/app/admin/(protected)/settings/actions";
import { createClient } from "@/lib/supabase/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { Card } from "@/components/ui/Card";

function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-4 p-6">
      <h2 className="text-base font-semibold text-brand-black">{title}</h2>
      {children}
    </Card>
  );
}

function Toggle({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked: boolean;
}) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5 text-sm">
      {label}
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 accent-brand-blue"
      />
    </label>
  );
}

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    const result = await updateStoreSettings(formData);
    setMessage(result?.error ? result.error : "Settings saved.");
  }

  async function handleLogout() {
    setLoggingOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <form action={handleSubmit} className="flex max-w-2xl flex-col gap-6">
      <SettingsSection title="Store Settings">
        <label className="flex flex-col gap-1 text-sm">
          Store Name
          <input
            name="store_name"
            required
            defaultValue={settings.store_name}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Store Logo
          <ImageUploadField name="logo_url" defaultValue={settings.logo_url ?? ""} />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Store Email
          <input
            name="store_email"
            type="email"
            defaultValue={settings.store_email ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Phone Number
          <input
            name="phone_number"
            defaultValue={settings.phone_number ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Store Address
          <textarea
            name="store_address"
            rows={3}
            defaultValue={settings.store_address ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>
      </SettingsSection>

      <SettingsSection title="Payment Settings">
        <p className="text-xs text-neutral-500">
          Only Cash on Delivery is actually wired up to checkout today — the others are
          shown as &quot;Coming Soon&quot; there. These toggles control which methods are
          marked available; connecting a real gateway is separate work.
        </p>
        <Toggle name="cod_enabled" label="Cash on Delivery" defaultChecked={settings.cod_enabled} />
        <Toggle name="upi_enabled" label="UPI" defaultChecked={settings.upi_enabled} />
        <Toggle name="card_enabled" label="Credit / Debit Card" defaultChecked={settings.card_enabled} />
        <Toggle name="netbanking_enabled" label="Net Banking" defaultChecked={settings.netbanking_enabled} />
      </SettingsSection>

      <SettingsSection title="Shipping Settings">
        <label className="flex flex-col gap-1 text-sm">
          Delivery Charge (₹)
          <input
            name="delivery_charge"
            type="number"
            min="0"
            step="0.01"
            defaultValue={settings.delivery_charge}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Free Shipping Threshold (₹)
          <input
            name="free_shipping_threshold"
            type="number"
            min="0"
            step="0.01"
            placeholder="Leave blank to disable"
            defaultValue={settings.free_shipping_threshold ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Shipping Zones
          <input
            name="shipping_zones"
            placeholder="e.g. All India, Metro Cities Only"
            defaultValue={settings.shipping_zones ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Estimated Delivery Time
          <input
            name="estimated_delivery_time"
            placeholder="e.g. 3-5 business days"
            defaultValue={settings.estimated_delivery_time ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>
      </SettingsSection>

      <SettingsSection title="Account Settings">
        <Toggle name="notify_new_order" label="Email me about new orders" defaultChecked={settings.notify_new_order} />
        <Toggle name="notify_low_stock" label="Email me about low stock" defaultChecked={settings.notify_low_stock} />

        <Link
          href="/admin/profile/password"
          className="rounded-xl border border-neutral-200 px-3 py-2.5 text-sm text-neutral-700 transition-colors hover:border-brand-blue hover:text-brand-blue"
        >
          Change password →
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
        >
          <LogOut size={15} />
          {loggingOut ? "Logging out…" : "Logout"}
        </button>
      </SettingsSection>

      {message && (
        <p className={`text-sm ${message === "Settings saved." ? "text-green-700" : "text-red-600"}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        className="self-start rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
      >
        Save Changes
      </button>
    </form>
  );
}
