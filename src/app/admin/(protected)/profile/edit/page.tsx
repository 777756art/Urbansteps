import { createClient } from "@/lib/supabase/server";
import { updateAdminProfile } from "./actions";

export default async function EditAdminProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, email")
    .eq("id", user!.id)
    .single();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Edit Profile</h1>

      <form
        action={updateAdminProfile}
        className="flex max-w-md flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm"
      >
        {error && <p className="text-sm text-red-600">{error}</p>}

        <label className="flex flex-col gap-1 text-sm">
          Full name
          <input
            name="full_name"
            required
            defaultValue={profile?.full_name ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Phone Number
          <input
            name="phone"
            defaultValue={profile?.phone ?? ""}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            disabled
            value={profile?.email || user!.email || ""}
            className="rounded-xl border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-500"
          />
        </label>

        <button
          type="submit"
          className="mt-2 rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
