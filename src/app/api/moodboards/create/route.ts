import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Authenticate the user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = user.id;

    // Parse the request body
    const { title, teamId } = await request.json();

    // Validate required inputs
    if (!title || !teamId) {
      return NextResponse.json({ error: "Title and Team ID are required" }, { status: 400 });
    }

    // Insert the new moodboard into the database
    const { data, error } = await supabase
      .from('moodboards')
      .insert({
        created_by: user.id,
        team_id: teamId,
        title: title,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating moodboard:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ moodboard: data }, { status: 201 });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: "Unexpected error occurred." }, { status: 500 });
  }
}