"use server"

import { createClient } from "@supabase/supabase-js";
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get('teamId');
  const includeDetails = searchParams.get('includeDetails') === 'true';

  if (!teamId) {
    return NextResponse.json({ error: "Team ID is required" }, { status: 400 });
  }

  // First get the basic event data
  const { data: events, error: eventsError } = await supabase
    .from("event_plans")
    .select('*')
    .eq('team_id', teamId)
    .order('created_at', { ascending: false });

  if (eventsError) {
    return NextResponse.json({ error: eventsError.message }, { status: 400 });
  }

  // If details are requested, fetch counts for each event
  if (includeDetails && events) {
    const eventsWithDetails = await Promise.all(events.map(async (event) => {
      // Get notes count
      const { count: notesCount } = await supabase
        .from('event_plan_notes')
        .select('*', { count: 'exact', head: true })
        .eq('event_plan_id', event.id);

      // Get links count
      const { count: linksCount } = await supabase
        .from('event_plan_links')
        .select('*', { count: 'exact', head: true })
        .eq('event_plan_id', event.id);

      // Get documents count
      const { count: documentsCount } = await supabase
        .from('event_plan_documents')
        .select('*', { count: 'exact', head: true })
        .eq('event_plan_id', event.id);

      return {
        ...event,
        notes_count: notesCount || 0,
        links_count: linksCount || 0,
        documents_count: documentsCount || 0,
      };
    }));

    return NextResponse.json({ data: eventsWithDetails }, { status: 200 });
  }

  // Return basic event data if details not requested
  return NextResponse.json({ data: events }, { status: 200 });
}

export async function POST(request: Request) {
  const { id, title, description, date, budget, team_id } = await request.json();
  
  if (!team_id) {
    return NextResponse.json({ error: "Team ID is required" }, { status: 400 });
  }

  const { data, error } = await supabase.from("event_plans").insert({
    id,
    title,
    description,
    date,
    budget,
    team_id
  });

  if (error) {
    console.error("Supabase error:", error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();

  const { error } = await supabase
    .from("event_plans")
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ message: "Event deleted successfully" }, { status: 200 });
}

export async function PATCH(request: Request) {
  const updates = await request.json();
  const { id, ...updateFields } = updates;

  // Skip PATCH request if only cover_photo_url is being updated
  // since that's handled by the dedicated cover photos endpoint
  if (Object.keys(updateFields).length === 1 && 'cover_photo_url' in updateFields) {
    return NextResponse.json({ message: "Cover photo updates are handled separately" });
  }

  // Remove cover_photo_url from updates if present
  const { cover_photo_url, ...otherUpdates } = updateFields;

  const { data, error } = await supabase
    .from('event_plans')
    .update(otherUpdates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.log("error:", error)
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}
