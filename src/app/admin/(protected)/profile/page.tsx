import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function AdminProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, email")
    .eq("id", user!.id)
    .single();

  const name = profile?.full_name || "Admin";
  const email = profile?.email || user!.email || "";

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-brand-black">Profile</h1>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-black text-xl font-semibold text-white">
          {initials(name)}
        </div>

        <p className="text-lg font-medium text-brand-black">{name}</p>
        <p className="text-sm text-neutral-500">{email}</p>
        <p className="mt-3 text-sm text-neutral-600">Phone: {profile?.phone || "—"}</p>
        <p className="mt-1 text-sm text-neutral-600">Role: Administrator</p>

        <div className="mt-6 flex gap-3">
          <Link
            href="/admin/profile/edit"
            className="flex-1 rounded-full bg-brand-black px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-brand-blue"
          >
            Edit Profile
          </Link>
          <Link
            href="/admin/profile/password"
            className="flex-1 rounded-full border border-neutral-200 px-4 py-2.5 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-50"
          >
            Change Password
          </Link>
        </div>
      </div>
    </div>
  );
}
