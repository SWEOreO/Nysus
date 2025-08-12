"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  // Clear all cached data
  if (typeof window !== "undefined") {
    localStorage.removeItem("user_data_cache");
    localStorage.removeItem("team_data_cache");
    localStorage.removeItem("teammates_cache");
    localStorage.removeItem("onboarding_status");
  }

  // Clear all cookies
  const cookieStore = await cookies();
  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });

  return redirect("/signin");
}
