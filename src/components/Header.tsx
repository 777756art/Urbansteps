import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { HeaderClient } from "./HeaderClient";

export async function Header() {
  let isLoggedIn = false;
  let isAdmin = false;
  let cartCount = 0;
  let userName = "";
  let userEmail = "";

  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;

    if (user) {
      userEmail = user.email ?? "";

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, is_admin")
        .eq("id", user.id)
        .single();
      isAdmin = profile?.is_admin ?? false;
      userName = profile?.full_name || userEmail;

      const { count } = await supabase
        .from("cart_items")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);
      cartCount = count ?? 0;
    }
  }

  return (
    <HeaderClient
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      cartCount={cartCount}
      userName={userName}
      userEmail={userEmail}
    />
  );
}
