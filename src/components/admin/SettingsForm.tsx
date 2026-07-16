"use client";

import { useState } from "react";
import type { StoreSettings } from "@/types";
import { updateStoreSettings } from "@/app/admin/(protected)/settings/actions";

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    const result = await updateStoreSettings(formData);
    setMessage(result?.error ? result.error : "Settings saved.");
  }

  return (
    <form
      action={handleSubmit}
      className="flex max-w-xl flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm"
    >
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

      {message && (
        <p className={`text-sm ${message === "Settings saved." ? "text-green-700" : "text-red-600"}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        className="mt-2 self-start rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
      >
        Save Changes
      </button>
    </form>
  );
}
