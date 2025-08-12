import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getUsers() {
    try {
      const { data, error } = await supabase.auth.admin.listUsers();
      console.log("data:",data);
      if (error) throw error;
      return {
        success: true,
        users: data.users.map((user) => ({
          ...user,
          display_name: user.user_metadata?.display_name,
        })),
      };
    } catch (error: unknown) {
      console.error(error);
      return { error: error instanceof Error ? error.message : "Unknown error" };
    }
  }