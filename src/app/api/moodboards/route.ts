import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

//TODO: maybe do this a post this 
//params: teamId, moodboardId (optional)
export async function GET(request: NextRequest) {
  try {
    // Create a Supabase client instance
    const supabase = await createClient();

    const {
      data: { session },
    } = await supabase.auth.getSession();


    // Parse the request URL to get teamId and moodboardId
    const url = new URL(request.url);
    const teamId = url.searchParams.get("teamId");

    if (!session || !teamId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
        console.log(' i am not here')

    const userId = session.user.id;

    // Base query for moodboards
    let query = supabase.rpc('get_moodboards_with_previews', { team_id: teamId });

    const { data, error } = await query;
    console.log({data, error})

    if (error) {
      console.error("Error fetching moodboards with previews:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Return the data as JSON. Each moodboard includes its id, name (if available), and preview_images.
    return NextResponse.json({ moodboards: data });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Unexpected error occurred." },
      { status: 500 }
    );
  }
}