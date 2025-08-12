import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  console.log('API Route: Starting profile retrieval request');

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    console.log('API Route: Auth check result:', { userId: user?.id });

    if (!user) {
      console.log('API Route: No authenticated user found');
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Retrieve user profile data from the database
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('API Route: Error retrieving profile:', error);
      return NextResponse.json(
        { error: "Failed to retrieve profile" },
        { status: 500 }
      );
    }

    console.log('API Route: Profile retrieved successfully:', data);
    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error('API Route: Server error:', error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}