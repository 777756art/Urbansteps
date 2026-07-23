import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin, full_name, email")
    .eq("id", user.id)
    .single();

  if (!profile?.is_admin) {
    redirect("/admin/login?error=" + encodeURIComponent("This account does not have admin access."));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-gray/40 via-neutral-50 to-neutral-50">
      <AdminSidebar />
      <div className="lg:pl-64">
        <AdminTopbar
          adminName={profile.full_name || "Admin"}
          adminEmail={profile.email || user.email || ""}
        />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
